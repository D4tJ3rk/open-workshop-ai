const LOW_RISK_WORDS = ["stand", "holder", "guide", "organizer", "template", "spacer", "wedge"];
const UNSAFE_WORDS = ["pressure", "gas", "brake", "vehicle", "lifting", "medical", "electrical mains", "food contact"];

export function demoRequest(name) {
  if (name === "phone-stand") {
    return {
      title: "Cardboard phone stand",
      problem: "I need a simple stand to hold my phone at an angle on a desk.",
      materials: ["cardboard", "tape"],
      tools: ["pencil", "ruler", "scissors", "kitchen knife", "cutting board"],
      dimensions: {
        phone_width_mm: 75,
        phone_height_mm: 155,
        desired_angle_deg: 65,
        cardboard_size_mm: [260, 180]
      },
      constraints: {
        low_load: true,
        temporary_build: true,
        children_nearby: false
      }
    };
  }

  if (name === "cable-guide") {
    return {
      title: "Temporary under-desk cable guide",
      problem: "I need a temporary cable guide under a desk.",
      materials: ["cardboard", "tape", "string", "paper clips"],
      tools: ["pencil", "ruler", "scissors"],
      dimensions: {
        cable_bundle_diameter_mm: 18,
        guide_length_mm: 180
      },
      constraints: {
        low_load: true,
        temporary_build: true,
        no_hot_or_damaged_cables: true
      }
    };
  }

  throw new Error(`Unknown demo "${name}". Available demos: phone-stand, cable-guide.`);
}

export function generateGuide(request) {
  const normalized = normalizeRequest(request);
  const recipe = selectRecipe(normalized);
  const checks = runChecks(normalized, recipe);

  if (recipe.id === "phone-stand") {
    return renderPhoneStandGuide(normalized, checks);
  }

  if (recipe.id === "cable-guide") {
    return renderCableGuide(normalized, checks);
  }

  return renderGenericGuide(normalized, checks);
}

function normalizeRequest(request) {
  const problem = String(request.problem ?? request.title ?? "").trim();
  if (!problem) {
    throw new Error("Request needs a problem or title.");
  }

  return {
    title: request.title ?? titleFromProblem(problem),
    problem,
    materials: normalizeList(request.materials),
    tools: normalizeList(request.tools),
    dimensions: request.dimensions ?? {},
    constraints: request.constraints ?? {}
  };
}

function normalizeList(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((item) => String(item).toLowerCase().trim()).filter(Boolean);
  return String(value).split(",").map((item) => item.toLowerCase().trim()).filter(Boolean);
}

function selectRecipe(request) {
  const text = `${request.title} ${request.problem}`.toLowerCase();

  if (text.includes("phone") || text.includes("smartphone") || text.includes("handy")) {
    return { id: "phone-stand", label: "fold-and-slot cardboard phone stand" };
  }

  if (text.includes("cable") || text.includes("wire") || text.includes("cord")) {
    return { id: "cable-guide", label: "temporary low-load cable guide" };
  }

  return { id: "generic-helper", label: "low-tech household helper" };
}

function runChecks(request, recipe) {
  const warnings = [];
  const missing = [];
  const info = [];
  const text = `${request.problem} ${request.title}`.toLowerCase();

  for (const unsafe of UNSAFE_WORDS) {
    if (text.includes(unsafe)) {
      warnings.push(`This appears to involve ${unsafe}. Do not treat this MVP output as an engineering approval.`);
    }
  }

  if (!LOW_RISK_WORDS.some((word) => text.includes(word)) && !request.constraints.low_load) {
    warnings.push("The request does not clearly state that this is a low-load, non-critical build.");
  }

  if (hasAny(request.tools, ["kitchen knife", "craft knife", "knife", "cutter"])) {
    warnings.push("Knife use detected. Cut away from your body, use a cutting board, and prefer scissors where possible.");
  }

  if (request.constraints.children_nearby) {
    warnings.push("Children nearby: avoid knives, small loose parts, sharp wire, hot tools, and choking hazards.");
  }

  if (recipe.id === "phone-stand") {
    requireAny(request.materials, ["cardboard", "packaging board"], missing, "cardboard or packaging board");
    requireAny(request.materials, ["tape", "glue"], missing, "tape or glue");
    requireAny(request.tools, ["ruler", "measuring tape"], missing, "ruler or measuring tape");
    requireAny(request.tools, ["pencil", "pen"], missing, "pencil or pen");
    requireAny(request.tools, ["scissors", "kitchen knife", "craft knife", "knife"], missing, "scissors or a safe cutting tool");

    const angle = numberOr(request.dimensions.desired_angle_deg, 65);
    if (angle < 45 || angle > 75) {
      warnings.push("Desired angle is outside the practical 45-75 degree range for a simple cardboard stand.");
    }

    const phoneHeight = numberOr(request.dimensions.phone_height_mm, 155);
    const phoneWidth = numberOr(request.dimensions.phone_width_mm, 75);
    if (phoneHeight < 80 || phoneWidth < 40) {
      warnings.push("Phone dimensions look unusually small. Recheck the measured values.");
    }

    info.push("Use double-layer cardboard if the first prototype twists or bends.");
  }

  if (recipe.id === "cable-guide") {
    requireAny(request.materials, ["cardboard", "paper", "paper clips", "string", "tape"], missing, "cardboard, paper clips, string, or tape");
    requireAny(request.tools, ["scissors", "kitchen knife", "craft knife", "knife"], missing, "scissors or a safe cutting tool");
    requireAny(request.tools, ["ruler", "measuring tape"], missing, "ruler or measuring tape");

    if (!request.constraints.no_hot_or_damaged_cables) {
      warnings.push("Use only for intact, cool, low-risk cables. Do not use this guide for hot, damaged, or high-power cables.");
    }
  }

  const risk = warnings.length > 2 || missing.length > 2 ? "high" : warnings.length || missing.length ? "medium" : "low";

  return { recipe, warnings, missing, info, risk };
}

function renderPhoneStandGuide(request, checks) {
  const phoneWidth = numberOr(request.dimensions.phone_width_mm, 75);
  const phoneHeight = numberOr(request.dimensions.phone_height_mm, 155);
  const angle = numberOr(request.dimensions.desired_angle_deg, 65);
  const baseDepth = roundTo5(phoneHeight * 0.55);
  const backHeight = roundTo5(phoneHeight * 0.72);
  const supportWidth = roundTo5(phoneWidth + 30);
  const frontLip = Math.max(12, roundTo5(phoneWidth * 0.18));

  return markdown([
    `# Build Guide: ${request.title}`,
    "",
    `Problem: ${request.problem}`,
    "",
    "## Selected Concept",
    "Fold-and-slot cardboard phone stand with a taped double-layer back support.",
    "",
    renderChecks(checks),
    "",
    "## Measure",
    `- Phone width: ${phoneWidth} mm`,
    `- Phone height: ${phoneHeight} mm`,
    `- Target angle: ${angle} degrees`,
    "",
    "## Cut Layout",
    `- Back support panel: ${supportWidth} x ${backHeight} mm`,
    `- Base panel: ${supportWidth} x ${baseDepth} mm`,
    `- Front lip strip: ${supportWidth} x ${frontLip} mm`,
    "- Optional side triangles: 2 pieces, roughly base depth by back height, trimmed after test fit",
    "",
    "## Build Steps",
    "1. Mark all pieces on cardboard with pencil and ruler.",
    "2. Cut the back support, base panel, and front lip.",
    "3. Fold or tape the back support to the base so the phone rests at the target angle.",
    "4. Tape the front lip to the base so the phone cannot slide forward.",
    "5. Add side triangles or a second cardboard layer if the stand twists.",
    "6. Place the phone in the stand and adjust the back angle before final taping.",
    "",
    "## Stability Test",
    "- Tap test: gently tap the table. The phone should not slide out.",
    "- Slide test: push the stand lightly from the side. It should not collapse.",
    "- Tilt test: lean the phone slightly. If it tips, widen the base or lower the angle.",
    "",
    "## Fallbacks",
    "- If it bends: double the cardboard layer.",
    "- If it slides: add a wider front lip or a rubber band across the base.",
    "- If it tips backward: increase base depth by 30-50 mm.",
    "",
    "## Limits",
    "This is a low-load desk stand. It is not suitable for mounting above people, in vehicles, near heat, or near liquids."
  ]);
}

function renderCableGuide(request, checks) {
  const diameter = numberOr(request.dimensions.cable_bundle_diameter_mm, 18);
  const guideLength = numberOr(request.dimensions.guide_length_mm, 180);
  const channelWidth = roundTo5(diameter + 15);
  const tabWidth = 25;

  return markdown([
    `# Build Guide: ${request.title}`,
    "",
    `Problem: ${request.problem}`,
    "",
    "## Selected Concept",
    "Temporary cardboard-and-tape cable guide for cool, intact, low-risk cables.",
    "",
    renderChecks(checks),
    "",
    "## Measure",
    `- Cable bundle diameter: ${diameter} mm`,
    `- Target guide length: ${guideLength} mm`,
    "",
    "## Cut Layout",
    `- Main strip: ${guideLength} x ${channelWidth + 2 * tabWidth} mm`,
    `- Center channel width: ${channelWidth} mm`,
    `- Side tape tabs: ${tabWidth} mm each`,
    "",
    "## Build Steps",
    "1. Cut one cardboard strip to the layout size.",
    "2. Mark two fold lines so the center channel stays wide enough for the cable bundle.",
    "3. Fold the side tabs upward or outward depending on where it will be mounted.",
    "4. Tape the tabs under the desk or along the surface.",
    "5. Lay the cable bundle into the channel without pinching it.",
    "6. Add a loose string loop if the cables need gentle retention.",
    "",
    "## Test",
    "- Cable movement: cables should slide slightly, not be pinched.",
    "- Heat check: after 30 minutes, the guide and cables should remain cool.",
    "- Tape check: tug gently. If tape peels, increase tape area or reduce cable weight.",
    "",
    "## Limits",
    "Do not use for hot, damaged, high-power, mains, or overloaded cable bundles. Keep away from water and sharp edges."
  ]);
}

function renderGenericGuide(request, checks) {
  return markdown([
    `# Build Guide: ${request.title}`,
    "",
    `Problem: ${request.problem}`,
    "",
    "## Suggested Direction",
    "Start with a low-load cardboard, tape, string, or paper prototype. Keep it reversible and easy to inspect.",
    "",
    renderChecks(checks),
    "",
    "## Steps",
    "1. Measure the object and the space where the helper will be used.",
    "2. Make a paper or cardboard mockup first.",
    "3. Test the fit before adding tape or glue permanently.",
    "4. Reinforce only after the rough shape works.",
    "5. Run a gentle use test and stop if it bends, slips, heats up, or affects safety.",
    "",
    "## Limits",
    "This generic guide is only a starting point. Add a more specific build recipe before using it for anything important."
  ]);
}

function renderChecks(checks) {
  const lines = ["## Checks"];
  lines.push(`- Estimated build risk: ${checks.risk}`);

  if (checks.missing.length) {
    lines.push("- Missing or unclear inputs:");
    for (const item of checks.missing) lines.push(`  - ${item}`);
  }

  if (checks.warnings.length) {
    lines.push("- Warnings:");
    for (const warning of checks.warnings) lines.push(`  - ${warning}`);
  }

  if (checks.info.length) {
    lines.push("- Notes:");
    for (const note of checks.info) lines.push(`  - ${note}`);
  }

  return lines.join("\n");
}

function requireAny(list, options, missing, label) {
  if (!hasAny(list, options)) missing.push(label);
}

function hasAny(list, options) {
  return options.some((option) => list.includes(option));
}

function numberOr(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function roundTo5(value) {
  return Math.round(value / 5) * 5;
}

function titleFromProblem(problem) {
  return problem.split(/\s+/).slice(0, 8).join(" ");
}

function markdown(parts) {
  return `${parts.join("\n")}\n`;
}
