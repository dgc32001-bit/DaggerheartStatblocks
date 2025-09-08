let featureCount = 0;

function get(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

function buildAdversary() {
  const name = get("name");
  const tier = get("tier");
  const type = get("adv-type");
  const desc = get("description");
  const motives = get("motives");
  const experience = get("adversary-experience");
  const difficulty = get("difficulty");
  const thresholds = get("thresholds");
  const hp = get("hp");
  const stress = get("stress");
  const atkMod = get("attack");
  const atkDesc = get("attack-desc");
  const atkDist = get("attack-distance");
  const atkDmg = get("attack-damage");
  let dmgType = get("attack-damage-type");

  // Format damage type (uppercase fallback)
  dmgType = dmgType ? dmgType.toUpperCase() : "";

  let md =
    `## ${name}\n\n` +
    `**Tier:** #Tier_${tier}  \n` +
    `**Type:** #${type}  \n\n` +
    `*${desc}*  \n\n` +
    `**Motives & Tactics:** ${motives}  \n\n` +
    `**Difficulty:** ${difficulty} | **Thresholds:** ${thresholds} | **HP:** ${hp} | **Stress:** ${stress}  \n` +
    `**ATK:** ${atkMod} | **${atkDesc}:** ${atkDist} | ${atkDmg} ${dmgType}  \n`;

  if (experience) {
    md += `**Experience:** ${experience}  \n\n`;
  }

  let featuresMarkdown = "";

  for (let i = 1; i <= featureCount; i++) {
    const title = get(`feature-title-${i}`);
    const ftype = get(`feature-type-${i}`);
    const descF = get(`feature-desc-${i}`);
    if (title || descF) {
      featuresMarkdown += `**${title} - ${ftype}:** ${descF}\n\n`;
    }
  }

  if (featuresMarkdown.trim() !== "") {
    md += `**FEATURES**\n\n` + featuresMarkdown + `---\n`;
  }

  return md;
}

document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("addFeature");
  const featuresDiv = document.getElementById("features");
  const genBtn = document.getElementById("generateAdv");
  const clearBtn = document.getElementById("clearAdv");
  const downloadBtn = document.getElementById("downloadAdv");
  const outputEl = document.getElementById("output");

  if (!addBtn || !featuresDiv || !outputEl) {
    console.error("Missing one or more required elements in Adversary form");
    return;
  }

  function addFeature() {
    featureCount++;
    const div = document.createElement("div");
    div.className = "feature";
    div.innerHTML = `
      <h3>Feature ${featureCount}</h3>
      <label for="feature-title-${featureCount}">Title</label>
      <input id="feature-title-${featureCount}" placeholder="Feature title">
      <label for="feature-type-${featureCount}">Type</label>
      <select id="feature-type-${featureCount}">
        <option>Passive</option>
        <option>Action</option>
        <option>Reaction</option>
      </select>
      <label for="feature-desc-${featureCount}">Description</label>
      <textarea id="feature-desc-${featureCount}" rows="2"></textarea>
    `;
    featuresDiv.appendChild(div);
  }

  // Initial seed
  addBtn.addEventListener("click", addFeature);
  addFeature();

  // Generate button to build the adversary markdown
  genBtn.addEventListener("click", () => {
    outputEl.textContent = buildAdversary();
    setTimeout(() => {
      outputEl.scrollIntoView({ behavior: "smooth" });
    }, 50);
  });

  // Clear button to reset form and output
  clearBtn.addEventListener("click", () => {
    featuresDiv.innerHTML = "";
    featureCount = 0;
    addFeature();
    document.getElementById("adversaryForm").reset();
    outputEl.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  downloadBtn.addEventListener("click", () => {
    const md = outputEl.textContent;
    const blob = new Blob([md], { type: "text/markdown" });
    const link = document.createElement("a");
    link.download = `adversary_${Date.now()}.md`;
    link.href = URL.createObjectURL(blob);
    link.click(); // Trigger download
    URL.revokeObjectURL(link.href);
  });

  const copyBtn = document.getElementById("copyMarkdown");
  const output = document.getElementById("output");
  if (copyBtn && output) {
    copyBtn.addEventListener("click", () => {
      // Use navigator clipboard API
      navigator.clipboard
        .writeText(output.textContent)
        .then(() => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => (copyBtn.textContent = "Copy Markdown"), 1200);
        })
        .catch(() => {
          copyBtn.textContent = "Failed to copy";
          setTimeout(() => (copyBtn.textContent = "Copy Markdown"), 1200);
        });
    });
  }
});
