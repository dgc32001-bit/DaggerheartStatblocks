let featureCount = 0;
let envFeatureCount = 0;

document.addEventListener("DOMContentLoaded", () => {
  // --- Adversary Features ---
  const addFeatureBtn = document.getElementById("addFeature");
  const featuresDiv = document.getElementById("features");

  addFeatureBtn.addEventListener("click", () => {
    featureCount++;
    const div = document.createElement("div");
    div.className = "feature";
    div.innerHTML = `
      <h3>Feature ${featureCount}</h3>
      <label>Title</label>
      <input id="feature-title-${featureCount}" placeholder="Feature title">
      <label>Description</label>
      <textarea id="feature-desc-${featureCount}" rows="2"></textarea>
    `;
    featuresDiv.appendChild(div);
  });

  // Seed the first feature
  addFeatureBtn.click();

  // --- Environment Features ---
  const addEnvBtn = document.getElementById("addEnvFeature");
  const envDiv = document.getElementById("env-features");

  addEnvBtn.addEventListener("click", () => {
    envFeatureCount++;
    const div = document.createElement("div");
    div.className = "feature";
    div.innerHTML = `
      <h3>Feature ${envFeatureCount}</h3>
      <label>Title</label>
      <input id="env-feature-title-${envFeatureCount}" placeholder="Feature title">
      <label>Description</label>
      <textarea id="env-feature-desc-${envFeatureCount}" rows="2"></textarea>
    `;
    envDiv.appendChild(div);
  });

  addEnvBtn.click();

  // --- Generate & Clear Buttons ---
  document.getElementById("generateAdv").addEventListener("click", () => {
    document.getElementById("output").textContent = buildAdversary();
    document.getElementById("output").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("clearAdv").addEventListener("click", () => {
    // Reset counter before wiping
    featureCount = 0;
    // Clear all feature fields
    featuresDiv.innerHTML = "";
    // Add back one blank feature (will label as Feature 1)
    addFeatureBtn.click();
    // Clear other inputs
    document.getElementById("adversaryForm").reset();
    document.getElementById("output").textContent = "";
  });

  document.getElementById("generateEnv").addEventListener("click", () => {
    document.getElementById("output").textContent = buildEnvironment();
    document.getElementById("output").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("clearEnv").addEventListener("click", () => {
    envFeatureCount = 0;
    envDiv.innerHTML = "";
    addEnvBtn.click();
    document.getElementById("environmentForm").reset();
    document.getElementById("output").textContent = "";
  });
});

// Utility to fetch values
function get(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

// Build the Adversary markdown
function buildAdversary() {
  let md = `# ${get("name")}\n`;
  md += `**${get("tier")}**  \n`;
  md += `*${get("description")}*  \n`;
  md += `**Motives & Tactics:** ${get("motives")}  \n---\n\n`;

  md += `**Difficulty:** ${get("difficulty")}  \n`;
  md += `**Thresholds:** ${get("thresholds")}  \n`;
  md += `**HP:** ${get("hp")}  \n`;
  md += `**Stress:** ${get("stress")}  \n\n`;

  md += `**Attack:** ${get("attack")}  \n`;
  md += `**Defense:** ${get("defense")}  \n`;
  md += `---\n\n### FEATURES\n\n`;

  for (let i = 1; i <= featureCount; i++) {
    const title = get(`feature-title-${i}`);
    const desc = get(`feature-desc-${i}`);
    if (title || desc) {
      md += `**${title}:** ${desc}\n\n`;
    }
  }

  return md + `---\n`;
}

// Build the Environment markdown
function buildEnvironment() {
  let md = `# ${get("env-name")}\n`;
  md += `*${get("env-description")}*  \n`;
  md += `**Tier:** ${get("env-tier")}  \n`;
  md += `**Tags:** ${get("env-tags")}  \n\n`;

  md += `**Danger:** ${get("env-danger")}  \n`;
  md += `**Reward:** ${get("env-reward")}  \n`;
  md += `---\n\n### FEATURES\n\n`;

  for (let i = 1; i <= envFeatureCount; i++) {
    const title = get(`env-feature-title-${i}`);
    const desc = get(`env-feature-desc-${i}`);
    if (title || desc) {
      md += `**${title}:** ${desc}\n\n`;
    }
  }

  return md + `---\n`;
}

// Downloads the provided markdown content as a file with a timestamped filename
function downloadMarkdown(content, prefix) {
  // Create blob with markdown content
  const blob = new Blob([content], { type: "text/markdown" });

  // Create temporary link element
  const link = document.createElement("a");

  // Generate timestamp for filename
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

  // Set link properties
  link.download = `${prefix}_${timestamp}.md`;
  link.href = window.URL.createObjectURL(blob);

  // Trigger download and cleanup with try/finally
  try {
    document.body.appendChild(link);
    link.click();
  } finally {
    document.body.removeChild(link);
    window.URL.revokeObjectURL(link.href);
  }
}

// Add event listeners
document.getElementById("downloadAdv").addEventListener("click", () => {
  const markdownContent = document.getElementById("output").textContent;
  downloadMarkdown(markdownContent, "adversary");
});

document.getElementById("downloadEnv").addEventListener("click", () => {
  const markdownContent = document.getElementById("output").textContent;
  downloadMarkdown(markdownContent, "environment");
});
