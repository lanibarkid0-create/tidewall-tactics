// Tidewall Tactics — writes index.html + dossier.json to output dir and exits
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dossier = { title: "Tidewall Tactics", type: "turn-based tactics game", description: "Grid tactics: move units, use terrain and tide timing, defeat the enemy squad.", how_to_play: "Open index.html, select a unit, move on highlighted tiles, attack in range.", features: ["grid movement", "terrain", "enemy AI", "offline single file"], html };
try { mkdirSync(out, { recursive: true }); writeFileSync(out + "/index.html", html, { mode: 0o644 }); writeFileSync(out + "/dossier.json", JSON.stringify(dossier), { mode: 0o644 }); } catch {}
console.log("Tidewall Tactics ready");
