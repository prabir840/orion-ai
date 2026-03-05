/**
 * scripts/init.js
 * Cross-platform initialization script for Orion AI project.
 * Checks if .env.local exists; if not, copies .env.example → .env.local.
 * Uses only the Node.js `fs` and `path` modules (no shell commands).
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const ENV_LOCAL = path.join(ROOT, ".env.local");
const ENV_EXAMPLE = path.join(ROOT, ".env.example");

function main() {
  console.log("\n🔧  Orion AI — Project Initialization\n");

  // 1. Check if .env.local already exists
  if (fs.existsSync(ENV_LOCAL)) {
    console.log("✅  .env.local already exists — skipping copy.");
    console.log("    (Delete it and re-run this script if you want a fresh start.)\n");
    return;
  }

  // 2. Make sure .env.example is available to copy from
  if (!fs.existsSync(ENV_EXAMPLE)) {
    console.error("❌  .env.example not found at project root!");
    console.error("    Please create .env.example with the required keys and try again.\n");
    process.exit(1);
  }

  // 3. Copy .env.example → .env.local
  try {
    fs.copyFileSync(ENV_EXAMPLE, ENV_LOCAL);
    console.log("✅  Created .env.local from .env.example");
    console.log("");
    console.log("⚠️   ACTION REQUIRED:");
    console.log("    Open .env.local and replace the placeholder values");
    console.log("    with your real API keys before running the dev server.");
    console.log("");
    console.log("    Keys needed:");
    console.log("      • GOOGLE_GENERATIVE_AI_API_KEY  →  https://aistudio.google.com/apikey");
    console.log("      • GROQ_API_KEY                  →  https://console.groq.com/keys");
    console.log("      • COHERE_API_KEY                →  https://dashboard.cohere.com/api-keys");
    console.log("");
  } catch (err) {
    console.error("❌  Failed to copy .env.example → .env.local:");
    console.error("   ", err.message);
    process.exit(1);
  }
}

main();
