#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { demoRequest, generateGuide } from "./generator.js";

function usage() {
  return `Open Workshop AI v0.1

Usage:
  node src/cli.js <request.json>
  node src/cli.js <request.json> --output guide.md
  node src/cli.js --demo phone-stand
  node src/cli.js --demo cable-guide --output guide.md

The request file is JSON. See examples/*.request.json.
`;
}

function parseArgs(argv) {
  const args = [...argv];
  const parsed = { input: null, output: null, demo: null, help: false };

  while (args.length > 0) {
    const arg = args.shift();
    if (arg === "--help" || arg === "-h") {
      parsed.help = true;
    } else if (arg === "--output" || arg === "-o") {
      parsed.output = args.shift();
    } else if (arg === "--demo") {
      parsed.demo = args.shift();
    } else if (!parsed.input) {
      parsed.input = arg;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return parsed;
}

function readRequest(parsed) {
  if (parsed.demo) {
    return demoRequest(parsed.demo);
  }

  if (!parsed.input) {
    throw new Error("No request file given. Use --help for usage.");
  }

  const inputPath = resolve(parsed.input);
  return JSON.parse(readFileSync(inputPath, "utf8"));
}

function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (parsed.help) {
    process.stdout.write(usage());
    return;
  }

  const request = readRequest(parsed);
  const guide = generateGuide(request);

  if (parsed.output) {
    const outputPath = resolve(parsed.output);
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, guide, "utf8");
    process.stdout.write(`Wrote ${outputPath}\n`);
  } else {
    process.stdout.write(guide);
  }
}

try {
  main();
} catch (error) {
  process.stderr.write(`Error: ${error.message}\n\n${usage()}`);
  process.exitCode = 1;
}
