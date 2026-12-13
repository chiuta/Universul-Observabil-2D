// UO-2D — exportul CSV: ghilimele duble, fără formule, BOM UTF-8, 112 rânduri de date, același număr de coloane peste tot.
// Rulare: PW_ROOT=<dir cu playwright> node tests/csv-export.test.mjs
import {createRequire} from "module"; import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const FILE = "file://" + path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "index.html");
let fails = 0; const check = (n, c, x) => { c ? console.log("  ok  " + n) : (fails++, console.log("FAIL  " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : ""))); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
const ctx = await b.newContext({viewport: {width: 1280, height: 800}, acceptDownloads: true}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
await p.goto(FILE); await p.waitForFunction(() => typeof csvCell === "function" && typeof GALAXIES !== "undefined", null, {timeout: 20000});
const cells = await p.evaluate(() => [csvCell('M87 "Virgo A"'), csvCell("=1+1"), csvCell("a\nb"), csvCell(null), csvCell("Căile")]);
check('ghilimele duble dublate', cells[0] === '"M87 ""Virgo A"""', cells[0]);
check('formulă neutralizată', cells[1] === `"'=1+1"`, cells[1]);
check('linii noi înlocuite cu spațiu', cells[2] === '"a b"', cells[2]);
check('null → text gol', cells[3] === '""');
check('diacritice neschimbate', cells[4] === '"Căile"');
const [dl] = await Promise.all([p.waitForEvent("download", {timeout: 15000}), p.evaluate(() => document.getElementById("csvBtn").click())]);
const f = await dl.path(); const raw = fs.readFileSync(f, "utf8");
check("fișierul începe cu BOM UTF-8", raw.charCodeAt(0) === 0xFEFF);
const lines = raw.replace(/^﻿/, "").split("\n");
check("antet + 112 rânduri", lines.length === 113, lines.length);
const n = await p.evaluate(() => GALAXIES.length); check("112 intrări în catalog", n === 112, n);
const cols = l => { let c = 1, q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === "," && !q) c++; } return c; };
check("7 coloane pe fiecare rând", lines.every(l => cols(l) === 7), lines.filter(l => cols(l) !== 7).slice(0, 2));
check("fără erori JS", errs.length === 0, errs);
await b.close(); process.exit(fails ? 1 : 0);
