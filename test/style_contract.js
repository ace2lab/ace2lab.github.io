const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();

const read = (relPath) => fs.readFileSync(path.join(root, relPath), "utf8");
const exists = (relPath) => fs.existsSync(path.join(root, relPath));
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const failures = [];

const packageJson = JSON.parse(read("package.json"));
const scripts = packageJson.scripts || {};
for (const forbiddenScript of ["build:css", "build:tailwind", "build:tailwind:watch"]) {
  if (Object.prototype.hasOwnProperty.call(scripts, forbiddenScript)) {
    failures.push(`Starter package.json must not define \`${forbiddenScript}\`; build ownership belongs to gem repos.`);
  }
}

const config = read("_config.yml");
if (!/^\s*theme:\s*al_folio_core\s*$/m.test(config)) {
  failures.push("`_config.yml` must keep `theme: al_folio_core` for thin-starter wiring.");
}
if (!/^\s*-\s*al_folio_core\s*$/m.test(config)) {
  failures.push("`_config.yml` plugins must include `al_folio_core`.");
}
if (!/^\s*-\s*al_folio_distill\s*$/m.test(config)) {
  failures.push("`_config.yml` plugins must include `al_folio_distill` (distill is plugin-owned).");
}
if (!/^\s*-\s*al_cookie\s*$/m.test(config)) {
  failures.push("`_config.yml` plugins must include `al_cookie` (cookie consent is plugin-owned).");
}
if (!/^\s*-\s*al_icons\s*$/m.test(config)) {
  failures.push("`_config.yml` plugins must include `al_icons` (icon runtime is plugin-owned).");
}
if (!/^\s*-\s*al_math\s*$/m.test(config)) {
  failures.push("`_config.yml` plugins must include `al_math` when math features are enabled.");
}

for (const libraryKey of ["fontawesome", "academicons", "scholar-icons"]) {
  if (!new RegExp(`^\\s{2}${escapeRegExp(libraryKey)}:\\s*$`, "m").test(config)) {
    failures.push(`\`_config.yml\` must define \`third_party_libraries.${libraryKey}\` for al_icons runtime wiring.`);
    continue;
  }
  if (!new RegExp(`^\\s{2}${escapeRegExp(libraryKey)}:[\\s\\S]*?^\\s{4}integrity:\\s*$[\\s\\S]*?^\\s{6}css:\\s*\"sha`, "m").test(config)) {
    failures.push(`\`_config.yml\` should define an SRI hash for \`third_party_libraries.${libraryKey}.integrity.css\`.`);
  }
}

for (const libraryKey of ["tikzjax", "tocbot"]) {
  if (!new RegExp(`^\\s{2}${escapeRegExp(libraryKey)}:\\s*$`, "m").test(config)) {
    failures.push(`\`_config.yml\` must define \`third_party_libraries.${libraryKey}\` for v1 runtime contracts.`);
  }
}

const gemfile = read("Gemfile");
// The point of this check is that `al_math` is pinned to *a* released version,
// not to any particular one. Hard-coding the number here meant every routine
// version bump failed the style contract until someone remembered to edit this
// file too, which is a tripwire for the bump rather than for the boundary.
if (!/gem 'al_math', '= \d+\.\d+\.\d+'/.test(gemfile)) {
  failures.push("`Gemfile` should pin `al_math` to an exact released version (`= x.y.z`).");
}
if (/gem 'al_math',\s*:git =>/.test(gemfile)) {
  failures.push("`Gemfile` must not use git-branch pin for `al_math`; use released gem version.");
}

for (const forbiddenPath of ["_layouts", "_sass", "_scripts", "assets/tailwind", "tailwind.config.js", "assets/webfonts"]) {
  if (exists(forbiddenPath)) {
    failures.push(`Starter must not own core component path \`${forbiddenPath}\`; move ownership to the corresponding gem.`);
  }
}

for (const forbiddenGlobPath of [
  "assets/fonts/academicons.woff",
  "assets/fonts/academicons.ttf",
  "assets/fonts/scholar-icons.woff",
  "assets/fonts/scholar-icons.ttf",
]) {
  if (exists(forbiddenGlobPath)) {
    failures.push(`Starter must not own icon runtime artifact \`${forbiddenGlobPath}\`; icon ownership belongs to al_icons.`);
  }
}

for (const requiredPath of ["test/visual", "test/integration_plugin_toggles.sh", "test/integration_distill.sh"]) {
  if (!exists(requiredPath)) {
    failures.push(`Starter integration/visual contract missing required path: \`${requiredPath}\`.`);
  }
}

// -----------------------------------------------------------------------------
// ACE² Lab Editorial Styling, Typography & Chemical Notation Contracts
// -----------------------------------------------------------------------------
function collectFiles(relDir, extPattern) {
  const absDir = path.join(root, relDir);
  if (!fs.existsSync(absDir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    const childRel = path.join(relDir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(childRel, extPattern));
    } else if (extPattern.test(entry.name)) {
      out.push(childRel);
    }
  }
  return out;
}

// 1. Forbid page-local <style> blocks inside _pages/*.md (all styling belongs in assets/css/)
for (const relPage of collectFiles("_pages", /\.md$/)) {
  const content = read(relPage);
  if (/<style\b/i.test(content)) {
    failures.push(`\`${relPage}\` must not contain inline \`<style>\` blocks; move rules to \`assets/css/editorial_typography.css\`.`);
  }
}

// 2. Zero inline bolding contract: forbid <strong>, <b>, and markdown ** in ACE² templates, news, and JS
const ace2ScanFiles = [
  ...collectFiles("_pages", /\.(md|html|liquid)$/),
  ...collectFiles("_includes", /\.(liquid|html)$/),
  ...collectFiles("_news", /\.md$/),
  ...collectFiles("assets/js", /\.js$/),
];
for (const relFile of ace2ScanFiles) {
  // Exclude upstream al-folio demo pages stripped in production if any
  if (/_pages\/(cv|dropdown|profiles|repositories|books|blog)\.md$/.test(relFile)) continue;
  const lines = read(relFile).split("\n");
  lines.forEach((line, idx) => {
    if (/<(strong|b)(?:\s|>)/i.test(line)) {
      failures.push(`\`${relFile}:${idx + 1}\` contains forbidden inline bold tag (\`<strong>\` / \`<b>\`); use semantic span classes.`);
    }
  });
}

// 3. 13px (0.8125rem) readable type floor across ACE² custom stylesheets
for (const relCss of collectFiles("assets/css", /\.css$/)) {
  const lines = read(relCss).split("\n");
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("/*") || trimmed.startsWith("*")) return;
    for (const m of line.matchAll(/font-size:\s*([0-9]*\.?[0-9]+)(rem|px)\b/gi)) {
      const val = parseFloat(m[1]);
      const unit = m[2].toLowerCase();
      if (val === 0) continue;
      if ((unit === "rem" && val < 0.8125) || (unit === "px" && val < 13)) {
        failures.push(`\`${relCss}:${idx + 1}\` violates 13px (0.8125rem) type floor: \`${m[0]}\`.`);
      }
    }
  });
}

// 4. Chemical formula subscript invariant on ACE² display data & pages
const plainChemRe = /\b(TiO2|SnO2|NO2|SO2|CO2|NH3|ND3|C6D6|V2O5|WO3|Al2O3|ZrO2|KNbO3|K2Ti2O5)\b/;
for (const relData of ["_data/domestic.yml", "_data/patents.yml", "_data/members.yml", "_pages/projects.md"]) {
  if (!exists(relData)) continue;
  const lines = read(relData).split("\n");
  lines.forEach((line, idx) => {
    const t = line.trim();
    if (!t || t.startsWith("#")) return;
    // Strip URLs, file paths, and HTML tag attributes before checking display text
    const stripped = line
      .replace(/https?:\/\/\S+/g, "")
      .replace(/assets\/\S+/g, "")
      .replace(/\b(?:alt|id|href|src|data-[a-z0-9_-]+)=["'][^"']*["']/gi, "");
    const hit = stripped.match(plainChemRe);
    if (hit) {
      failures.push(`\`${relData}:${idx + 1}\` contains unformatted chemical formula \`${hit[1]}\` (use Unicode subscripts or \`<sub>\`).`);
    }
  });
}

if (exists("_bibliography/papers.bib")) {
  const bibRaw = read("_bibliography/papers.bib");
  const bibLines = bibRaw.split("\n");
  bibLines.forEach((line, idx) => {
    if (!/^\s*title\s*=/i.test(line)) return;
    const hit = line.match(plainChemRe);
    if (hit) {
      failures.push(`\`_bibliography/papers.bib:${idx + 1}\` title contains unformatted chemical formula \`${hit[1]}\` (use \`<sub>\`).`);
    }
  });

  // 5. Publication month, reverse-chronological order & #pubYearChips parity invariant
  const MONTH_ORDER = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  const articleBlocks = bibRaw.split(/(?=^@article\s*\{)/im).filter((chunk) => /^@article\s*\{/i.test(chunk.trim()));
  const bibYearCounts = {};
  let prevTuple = null;
  for (const block of articleBlocks) {
    const keyMatch = block.match(/^@article\s*\{\s*([^,\s]+)\s*,/i);
    const key = keyMatch ? keyMatch[1] : "<unknown>";
    const yearMatch = block.match(/\byear\s*=\s*\{(\d{4})\}/);
    const monthMatch = block.match(/\bmonth\s*=\s*\{([A-Za-z]{3})\}/);
    if (!yearMatch) {
      failures.push(`\`_bibliography/papers.bib\` entry \`${key}\` is missing braced 4-digit \`year = {YYYY}\`.`);
      continue;
    }
    if (!monthMatch || !MONTH_ORDER[monthMatch[1]]) {
      failures.push(`\`_bibliography/papers.bib\` entry \`${key}\` must specify braced 3-letter \`month = {Jan..Dec}\`.`);
      continue;
    }
    const yr = parseInt(yearMatch[1], 10);
    const mo = MONTH_ORDER[monthMatch[1]];
    const isAccepted = /\bnote\s*=\s*\{[^}]*\bjust\s+accepted\b/i.test(block) ? 1 : 0;
    bibYearCounts[yr] = (bibYearCounts[yr] || 0) + 1;
    if (prevTuple) {
      const outOfOrder =
        yr > prevTuple.yr ||
        (yr === prevTuple.yr && isAccepted > prevTuple.isAccepted) ||
        (yr === prevTuple.yr && isAccepted === prevTuple.isAccepted && mo > prevTuple.mo);
      if (outOfOrder) {
        failures.push(
          `\`_bibliography/papers.bib\` entry \`${key}\` (${yr} ${monthMatch[1]}) violates reverse-chronological order after \`${prevTuple.key}\` (${prevTuple.yr} ${prevTuple.monthStr}).`
        );
      }
    }
    prevTuple = { key, yr, mo, monthStr: monthMatch[1], isAccepted };
  }

  if (exists("_pages/publications.md")) {
    const pubMd = read("_pages/publications.md");
    const chipCounts = {};
    for (const m of pubMd.matchAll(/class="pub-year-chip"\s+data-year="(\d{4})"[^>]*>\d{4}<span class="pub-year-chip__count">(\d+)<\/span>/g)) {
      chipCounts[parseInt(m[1], 10)] = parseInt(m[2], 10);
    }
    const allYears = new Set([...Object.keys(bibYearCounts).map(Number), ...Object.keys(chipCounts).map(Number)]);
    for (const yr of [...allYears].sort((a, b) => b - a)) {
      if ((bibYearCounts[yr] || 0) !== (chipCounts[yr] || 0)) {
        failures.push(
          `\`_pages/publications.md\` #pubYearChips count for ${yr} (${chipCounts[yr] || 0}) does not match \`_bibliography/papers.bib\` (${bibYearCounts[yr] || 0}).`
        );
      }
    }
  }
}

// 6. Award certificate title provenance invariant (_data/awards.yml)
if (exists("_data/awards.yml")) {
  const awardsRaw = read("_data/awards.yml");
  const awardBlocks = awardsRaw.split(/(?=^-\s+type:)/m).filter((chunk) => /^-\s+type:/.test(chunk.trim()));
  for (const block of awardBlocks) {
    const titleMatch = block.match(/^\s*title:\s*(.+)$/m);
    const issuerMatch = block.match(/^\s*issuer:\s*(.+)$/m);
    const recipientMatch = block.match(/^\s*recipient:\s*(.+)$/m);
    const dateMatch = block.match(/^\s*date:\s*(.+)$/m);
    const unquote = (val) => (val ? val.trim().replace(/^["']|["']$/g, "") : "");
    const title = unquote(titleMatch && titleMatch[1]);
    const issuer = unquote(issuerMatch && issuerMatch[1]);
    const label = `${unquote(recipientMatch && recipientMatch[1])} (${unquote(dateMatch && dateMatch[1])})`;
    if (!title) {
      failures.push(`\`_data/awards.yml\` entry for ${label} is missing \`title\`.`);
      continue;
    }
    if (issuer && title === issuer) {
      failures.push(`\`_data/awards.yml\` entry for ${label} sets \`title\` identical to \`issuer\` (\`${title}\`).`);
    }
    if (/학위수여식/.test(title)) {
      failures.push(
        `\`_data/awards.yml\` entry for ${label} uses unverified ceremony placeholder \`학위수여식\` in \`title\` (\`${title}\`); use actual certificate commendation text.`
      );
    }
  }
}

// 7. Sticky-dock negative-margin adjacency guard: a negative top margin on a sticky dock
//    (flush-docking trick) must be gated by a `:has()` structural adjacency selector, so any
//    element inserted between the tab bar and the dock falls back to margin 0 instead of overlapping it.
for (const relCss of collectFiles("assets/css", /\.css$/)) {
  const css = read(relCss).replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim().replace(/\s+/g, " ");
    if (/sticky/.test(selector) && /(?:^|[;\s])margin(?:-top|-block|-block-start)?\s*:\s*(?:calc\(\s*-|-)/.test(m[2]) && !/:has\(/.test(selector)) {
      failures.push(`\`${relCss}\` rule \`${selector}\` applies a negative margin to a sticky dock without a \`:has()\` adjacency guard.`);
    }
  }
}

// 8. Canonical funding/grant short-label invariant across papers, domestic journals, and patents
//    Prevents reintroducing verbose official grant titles or ambiguous ministry program names.
const legacyFundingRe =
  /(산업부\s*산업기술혁신사업|산업부\s*소재부품기술개발|탄소중립\s*지능형\s*에너지시스템\s*지역혁신선도|고로딩\s*건식\s*음극\s*제조공정\s*확보|연구재단\s+RLRC|연구재단\s+생애첫연구)/;
for (const { rel, fieldRe } of [
  { rel: "_bibliography/papers.bib", fieldRe: /^\s*funding\s*=/i },
  { rel: "_data/domestic.yml", fieldRe: /^\s*grant\s*:/i },
  { rel: "_data/patents.yml", fieldRe: /^\s*grant\s*:/i },
]) {
  if (!exists(rel)) continue;
  read(rel)
    .split("\n")
    .forEach((line, idx) => {
      if (!fieldRe.test(line)) return;
      const hit = line.match(legacyFundingRe);
      if (hit) {
        failures.push(
          `\`${rel}:${idx + 1}\` uses legacy/ambiguous funding label \`${hit[1]}\` (use canonical \`<기관>-<약칭>(<주제>, <과제번호>) - <지분>%\` taxonomy).`
        );
      }
    });
}

if (failures.length > 0) {
  console.error("Starter style contract check failed:");
  failures.forEach((message) => console.error(`- ${message}`));
  process.exit(1);
}

console.log("Starter style contract check passed.");
