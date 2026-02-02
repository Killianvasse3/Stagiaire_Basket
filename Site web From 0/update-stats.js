"use strict";

const fs = require("fs");
const path = require("path");

const dir = __dirname;
const jsonPath = path.join(dir, "player-stats-steals-blocks.json");
const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

const files = fs.readdirSync(dir).filter((f) => f.endsWith(".html") && f !== "index.html" && f !== "home.html" && f !== "404.html" && f !== "index-redirect.html" && f !== "Accueil - Légendes du Basket.html");

const STL_IDX = 7;
const BLK_IDX = 8;

function extractTds(rowHtml) {
  const tds = [];
  const re = /<td[^>]*>([\s\S]*?)<\/td>/gi;
  let m;
  while ((m = re.exec(rowHtml)) !== null) {
    tds.push({ full: m[0], content: m[1].trim() });
  }
  return tds;
}

function updateFile(filePath) {
  let html = fs.readFileSync(filePath, "utf8");
  if (!html.includes("Interceptions") || !html.includes("Contres")) {
    return { updated: false, reason: "no stats table" };
  }

  const basename = path.basename(filePath, ".html");
  const playerData = data[basename];
  if (!playerData || typeof playerData !== "object") {
    return { updated: false, reason: "no data for " + basename };
  }

  const tbodyStart = html.indexOf("<tbody>");
  const tbodyEnd = html.indexOf("</tbody>");
  if (tbodyStart === -1 || tbodyEnd === -1 || tbodyEnd <= tbodyStart) {
    return { updated: false, reason: "tbody not found" };
  }

  const beforeTbody = html.slice(0, tbodyStart + "<tbody>".length);
  const tbodyContent = html.slice(tbodyStart + "<tbody>".length, tbodyEnd);
  const afterTbody = html.slice(tbodyEnd);

  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let newBody = "";
  let match;
  let changed = 0;
  while ((match = rowRe.exec(tbodyContent)) !== null) {
    const rowHtml = match[1];
    const tds = extractTds(rowHtml);
    if (tds.length <= Math.max(STL_IDX, BLK_IDX)) {
      newBody += "<tr>" + match[1] + "</tr>";
      continue;
    }
    const season = tds[0].content;
    const seasonData = playerData[season];
    if (!seasonData) {
      newBody += "<tr>" + match[1] + "</tr>";
      continue;
    }
    const newStl = String(seasonData.steals ?? "—");
    const newBlk = String(seasonData.blocks ?? "—");
    const oldStl = tds[STL_IDX].content;
    const oldBlk = tds[BLK_IDX].content;
    if (oldStl === newStl && oldBlk === newBlk) {
      newBody += "<tr>" + match[1] + "</tr>";
      continue;
    }
    let newRow = "";
    let tdIdx = 0;
    const tdRe = /<td[^>]*>[\s\S]*?<\/td>/gi;
    let tdMatch;
    let lastIndex = 0;
    while ((tdMatch = tdRe.exec(rowHtml)) !== null) {
      if (tdIdx === STL_IDX) {
        newRow += tdMatch[0].replace(/>[\s\S]*?</, ">" + newStl + "<");
      } else if (tdIdx === BLK_IDX) {
        newRow += tdMatch[0].replace(/>[\s\S]*?</, ">" + newBlk + "<");
      } else {
        newRow += tdMatch[0];
      }
      tdIdx++;
      lastIndex = tdRe.lastIndex;
    }
    newBody += "<tr>" + newRow + "</tr>";
    changed++;
  }

  if (changed === 0) {
    return { updated: false, reason: "no rows changed" };
  }

  const newHtml = beforeTbody + newBody + afterTbody;
  fs.writeFileSync(filePath, newHtml, "utf8");
  return { updated: true, changed };
}

let ok = 0;
let skip = 0;
for (const f of files) {
  const filePath = path.join(dir, f);
  try {
    const result = updateFile(filePath);
    if (result.updated) {
      console.log("OK " + f + " (rows updated: " + result.changed + ")");
      ok++;
    } else {
      if (result.reason) console.log("Skip " + f + " — " + result.reason);
      skip++;
    }
  } catch (err) {
    console.error("Error " + f + ": " + err.message);
  }
}

console.log("\nDone. Updated: " + ok + ", Skipped: " + skip);
