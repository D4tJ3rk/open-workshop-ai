# Open Workshop AI

Open Workshop AI is an open human-AI workbench for designing, checking, and making useful things with the tools people actually have.

The project starts from a simple idea: a person describes what they need, the system asks what tools, materials, skills, and constraints are available, then human and AI iterate toward a buildable result.

## Vision

Open Workshop AI should help people move from idea to usable artifact:

```text
available tools + materials
-> problem / need
-> requirements
-> design options
-> generated instructions, templates, or geometry
-> checks and simulation where possible
-> human review and tweaks
-> fabrication guide
-> build feedback
```

The goal is not blind full automation. The goal is a practical collaboration loop where AI structures the work, deterministic tools do the checks, and humans keep judgment, safety, and context in the loop.

## Early Scope

The first MVP will focus on broadly useful household builds that do not require special machines:

- cardboard stands
- cable guides
- spacers and wedges
- organizers
- protective pads
- simple templates
- temporary holders and fixtures

Future modules can cover more specialized domains such as 3D-printed parts, heat exchangers, pneumatic components, lightweight structures, repair parts, and machine-specific workflows.

See [docs/mvp.md](docs/mvp.md) for the first MVP definition.

## Core Principles

- Build with the tools people actually have.
- Prefer transparent engineering assumptions over black-box answers.
- Keep humans in the decision loop.
- Separate AI reasoning from deterministic checks.
- Make every generated result explainable, editable, and reproducible.
- Build in public and welcome useful contributions.

## Planned Building Blocks

- Workshop profile: household tools, machines, materials, skills, measuring equipment.
- Requirement intake: chat-driven clarification of what needs to be built.
- Design modules: small domain-specific generators and templates.
- Output backends: text instructions, 2D templates, CAD, mesh, implicit geometry, and later PicoGK where it fits.
- Check pipeline: manufacturability checks, simple rules, and simulations where useful.
- Parameter panel: sliders and fields for human tweaking.
- Build guide: bill of materials, tools, steps, warnings, and test plan.

## Status

This repository is just starting. The first useful milestone is a tiny vertical slice:

1. Define a workshop profile.
2. Describe a simple part.
3. Generate a practical build plan.
4. Run basic feasibility and safety checks.
5. Export a fabrication guide.

## Try v0.1

Open Workshop AI currently ships a tiny Node.js CLI prototype with no external dependencies.

Requires Node.js 18 or newer.

Run a built-in demo:

```bash
node src/cli.js --demo phone-stand
node src/cli.js --demo cable-guide
```

Generate a guide from a request file:

```bash
node src/cli.js examples/phone-stand.request.json --output build/phone-stand-guide.md
```

The first recipes are intentionally low-tech:

- cardboard phone stand
- temporary under-desk cable guide

They produce Markdown build guides with materials, tools, dimensions, steps, warnings, and test checklists.

## Safety

Open Workshop AI should not present generated designs as certified engineering results. Critical parts, pressure vessels, vehicle components, electrical safety, lifting gear, medical devices, and other safety-relevant designs require qualified review, proper standards, and real validation.

## Contributing

This project is intended to grow in public. Contributions can be code, examples, machine profiles, material notes, fabrication workflows, test results, documentation, and real build feedback.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the first contribution guidelines.
See [docs/good-first-contributions.md](docs/good-first-contributions.md) for small ways to help.
