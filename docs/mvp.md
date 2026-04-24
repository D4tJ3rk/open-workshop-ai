# MVP Definition

The first MVP of Open Workshop AI should prove one thing:

> A person can describe a practical household problem, tell the system what simple tools and materials are available, iterate with AI, and receive a safe, buildable low-tech solution plus instructions.

The MVP is intentionally small. It is not a general engineering agent yet, and it does not assume access to a 3D printer, CNC machine, laser cutter, or specialist workshop.

## MVP Name

**MVP 0: Household Build Assistant**

## Target User

Someone who needs a small useful solution and has only ordinary household tools and materials:

- household user
- student
- parent
- renter
- repair-minded person
- hobby maker without a workshop
- technician prototyping a rough idea at home

The user does not need CAD knowledge or special machines.

## Starting Materials

The MVP starts with materials many people can find at home:

- paper
- cardboard
- packaging board
- tape
- glue
- string
- rubber bands
- plastic bottles
- jars or cans
- cloth
- scrap wood or sticks, if available
- screws, nails, clips, or zip ties, if available

The system should ask what is actually available instead of assuming all of these are present.

## Starting Tools

The MVP starts with very simple tools:

- pencil or pen
- ruler or measuring tape
- scissors
- kitchen knife or craft knife
- cutting board or safe cutting surface
- spoon, fork, or other common shaping aids
- optional: hand drill, screwdriver, pliers, hammer, lighter, stapler

Knife use must always include safety warnings and safer alternatives where possible.

## First Build Family

Start with one broad build family:

**Household helper for holding, guiding, spacing, protecting, or organizing something.**

Examples:

- phone stand from cardboard
- cable guide from cardboard and tape
- spacer or wedge from scrap material
- small organizer divider
- temporary holder for a sensor, webcam, light, or note
- anti-slip pad or protection layer
- simple measuring or drilling template
- improvised jig to position something repeatedly

This family is useful for many people, low-risk, and suitable for text instructions, 2D templates, and simple sketches before any advanced geometry backend exists.

## User Journey

1. User starts Open Workshop AI.
2. System asks what problem should be solved.
3. System asks what materials and tools are available.
4. System asks about size, location, load, environment, and safety limits.
5. System proposes 2-3 low-tech build concepts.
6. User chooses one concept.
7. System generates a structured build plan.
8. System runs basic feasibility and safety checks.
9. User can adjust dimensions or available materials.
10. System exports a fabrication package.

## Required MVP Outputs

The MVP should produce:

- clarified problem statement
- selected concept
- material list
- tool list
- dimensions to measure
- cutting, folding, carving, or assembly steps
- simple 2D layout or template, where useful
- safety warnings
- expected limitations
- inspection or test checklist
- fallback suggestion if the chosen material is unsuitable

The first MVP does not need to produce a 3D model.

## Workshop Profile Scope

The first workshop profile supports:

- household tools
- household materials
- basic measuring tools
- optional simple hand tools
- skill comfort level, such as "I can cut cardboard" or "I do not want to use a knife"

The profile should support "I only have paper, tape, scissors, and a kitchen knife" as a valid starting point.

## Checks in Scope

The first deterministic or rule-based checks should include:

- load is low enough for selected material
- object is not safety-critical
- sharp tools are required or avoided
- heat, water, electricity, food contact, or children are involved
- material thickness is plausible
- base is wide enough for a stand
- tape or glue area is large enough
- cut/fold complexity is suitable for the user
- dimensions fit available material size

These checks are not certification. They are practical guardrails.

## Out of Scope for MVP

The MVP does not attempt:

- certified structural design
- pressure vessels
- vehicle or safety-critical parts
- electrical safety certification
- food-safe certification
- load-bearing furniture
- medical devices
- full CAD generation
- 3D printing as a required path
- FEA or CFD
- automatic sourcing of real-time product data
- advanced PicoGK implicit structures

3D printing, CAD, simulation, and PicoGK remain future backends for users who have those tools.

## AI Role

The AI should:

- ask clarifying questions
- translate messy needs into a buildable plan
- suggest concepts using available materials
- explain tradeoffs
- avoid overclaiming strength or safety
- propose simpler alternatives when a plan is too risky
- write clear fabrication instructions

The AI should not be the authority that declares a build safe.

## Deterministic Tool Role

Deterministic code should eventually:

- store the workshop profile
- validate required fields
- run simple rule checks
- preserve dimensions and assumptions
- generate templates where possible
- report failures clearly

At the earliest stage, many checks can be rule-based before geometry generation exists.

## Success Criteria

The MVP is successful when a new user can:

- describe a small household need
- list available materials and tools
- receive 2-3 feasible concepts
- choose one
- adjust dimensions
- receive build steps
- see safety warnings and limits
- build or test a rough version
- share feedback or photos for improvement

## First Demo Scenario

> I need a simple stand to hold my phone at an angle on a desk. I have cardboard from a package, tape, scissors, a kitchen knife, a ruler, and a pencil.

Expected result:

- 2-3 concept options
- selected fold-and-slot cardboard stand
- measurements for phone width and desired angle
- cutting and folding layout
- tape reinforcement notes
- warning about cutting safely
- stability test: tap test, slide test, tilt test
- fallback: wider base or double-layer cardboard if unstable

## Second Demo Scenario

> I need a temporary cable guide under a desk. I have paper clips, tape, cardboard, string, scissors, and a ruler.

Expected result:

- low-load cable guide concept
- material choice and limits
- dimensions for cable bundle
- step-by-step assembly
- warning not to use for hot, damaged, or high-power cables
- test checklist

## Community Contribution Hooks

The MVP should make contributions easy:

- users can add household profiles
- users can submit real household problems
- users can add material notes
- users can improve safety rules
- users can contribute build recipes
- users can submit photos and feedback from real builds
- users can later contribute machine profiles for 3D printers, laser cutters, CNC, sewing machines, and other tools
