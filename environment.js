// environment.js
let envFeatureCount = 0;

// Utility to get form values
function get(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

// Build Markdown output
function buildEnvironment() {
  const name = get("env-name");
  const tier = get("env-tier");
  const type = get("env-type");
  const desc = get("env-description");
  const imp = get("env-impulses");
  const advs = get("env-adversaries");

  let md =
    `## ${name}\n\n` +
    `**Tier:** #Tier_${tier}  \n` +
    `**Type:** #${type}  \n\n` +
    `*${desc}*  \n\n` +
    `**Impulses:** ${imp}  \n` +
    `**Potential Adversaries:** ${advs}  \n` +
    `---\n\n`;

  if (envFeatureCount) {
    md += `### FEATURES\n\n`;
    for (let i = 1; i <= envFeatureCount; i++) {
      const title = get(`env-feature-title-${i}`);
      const descF = get(`env-feature-desc-${i}`);
      if (title || descF) {
        md += `**${title}:** ${descF}\n\n`;
      }
    }
    md += `---\n`;
  }

  return md;
}

document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("addEnvFeature");
  const envDiv = document.getElementById("env-features");
  const genBtn = document.getElementById("generateEnv");
  const clearBtn = document.getElementById("clearEnv");
  const downloadBtn = document.getElementById("downloadEnv");
  const outputEl = document.getElementById("output");

  // Guard clause
  if (!addBtn || !envDiv || !outputEl) {
    console.error("Missing one or more required elements");
    return;
  }

  // Add a feature block
  function addFeature() {
    envFeatureCount++;
    const div = document.createElement("div");
    div.className = "feature";
    div.innerHTML = `
      <h3>Feature ${envFeatureCount}</h3>
      <label for="env-feature-title-${envFeatureCount}">Title</label>
      <input id="env-feature-title-${envFeatureCount}" placeholder="Feature title">
      <label for="env-feature-desc-${envFeatureCount}">Description</label>
      <textarea id="env-feature-desc-${envFeatureCount}" rows="2" placeholder="Describe the feature"></textarea>
    `;
    envDiv.appendChild(div);
  }

  // Init
  addBtn.addEventListener("click", addFeature);
  addFeature(); // Initial block

  genBtn.addEventListener("click", () => {
    outputEl.textContent = buildEnvironment();
    setTimeout(() => {
      outputEl.scrollIntoView({ behavior: "smooth" });
    }, 50);
  });

  clearBtn.addEventListener("click", () => {
    document.getElementById("environmentForm").reset();
    envDiv.innerHTML = "";
    envFeatureCount = 0;
    addFeature();
    window.scrollTo({ top: 0, behavior: "smooth" });
    outputEl.textContent = "";
  });

  downloadBtn.addEventListener("click", () => {
    const md = outputEl.textContent;
    const blob = new Blob([md], { type: "text/markdown" });
    const link = document.createElement("a");
    link.download = `environment_${Date.now()}.md`;
    link.href = URL.createObjectURL(blob);
    link.click();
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
