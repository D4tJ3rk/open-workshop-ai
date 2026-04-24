# MVP Definition

The first MVP of Open Workshop AI should prove one thing:

> A person can describe a small workshop problem, define the tools they have, iterate with AI, and receive a buildable part plus fabrication instructions.

The MVP is intentionally small. It is not a general engineering agent yet.

## MVP Name

**MVP 0: Printable Workshop Utility Part**

## Target User

Someone with a basic workshop who needs a simple useful part:

- hobby maker
- repair-minded household user
- technician
- small workshop owner
- student
- engineer prototyping a fixture

The user does not need to be a CAD expert.

## First Part Family

Start with one part family:

**Mounting adapter / bracket / small fixture**

Examples:

- adapter plate between two hole patterns
- small wall or desk mount
- sensor or camera mount
- electronics board standoff plate
- spacer bracket
- simple jig for positioning or drilling

This is broad enough to be useful, but simple enough to check deterministically.

## User Journey

1. User starts Open Workshop AI.
2. System asks what tools and materials are available.
3. User describes the part they need.
4. System asks for missing dimensions and constraints.
5. System produces a structured part specification.
6. Generator creates a parametric model.
7. Check pipeline validates basic manufacturability.
8. User adjusts parameters with fields or sliders.
9. User reruns the pipeline.
10. System exports a fabrication package.

## Required MVP Outputs

The MVP should produce:

- parametric part definition
- 3D model preview
- exported geometry file, initially `STL`
- parameter list
- basic manufacturability report
- material suggestion
- tool list
- fabrication steps
- inspection or test checklist

## Workshop Profile Scope

The first workshop profile supports:

- FDM 3D printer
- nozzle diameter
- build volume
- available filament
- hand drill
- caliper
- common screws and nuts

Other fabrication methods can be documented later, but should not block the first MVP.

## Checks in Scope

The first deterministic checks should include:

- part fits selected printer build volume
- minimum wall thickness
- minimum plate thickness
- hole diameter sanity
- hole-to-edge distance
- screw clearance
- minimum spacing between holes
- print orientation suggestion
- estimated print risk: low / medium / high

These checks are not certification. They are practical workshop guardrails.

## Out of Scope for MVP

The MVP does not attempt:

- certified structural design
- pressure vessels
- vehicle or safety-critical parts
- electrical safety certification
- full FEA
- CFD
- universal CAD generation
- automatic sourcing of real-time product data
- multi-material manufacturing
- advanced PicoGK implicit structures

PicoGK remains a future backend for part families where implicit geometry, lattices, or volumetric structures are useful.

## AI Role

The AI should:

- ask clarifying questions
- translate human intent into structured requirements
- suggest safe defaults
- explain tradeoffs
- propose parameter changes when checks fail
- write fabrication instructions

The AI should not be the authority that declares a part safe.

## Deterministic Tool Role

Deterministic code should:

- generate geometry
- run checks
- preserve parameters
- produce repeatable outputs
- report failures clearly

## Success Criteria

The MVP is successful when a new user can:

- create a workshop profile
- describe a simple mounting part
- generate a first model
- adjust parameters
- rerun checks
- export an STL
- follow a fabrication guide
- understand the limits of the result

## First Demo Scenario

> I need an adapter plate to mount a small electronics board to an existing surface. I have an FDM printer, PETG, M3 screws, a hand drill, and calipers.

Expected result:

- plate with configurable dimensions
- board hole pattern
- mounting hole pattern
- optional standoffs
- printable STL
- screw and drill notes
- warnings for too-thin walls or holes too close to edges

## Community Contribution Hooks

The MVP should make contributions easy:

- users can add workshop profiles
- users can submit real part requests
- users can add machine presets
- users can improve check rules
- users can contribute new part-family modules
- users can share photos and feedback from built parts
