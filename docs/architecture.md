# Architecture Sketch

This is an early architecture sketch. It will change as the project becomes real.

## Main Components

### Workshop Profile

Stores available machines, tools, materials, measuring equipment, skills, and limits.

Examples:

- FDM printer with build volume and nozzle size
- drill press
- hand tools
- sheet material
- standard fasteners
- available filament

### Requirement Intake

Turns a human request into structured requirements.

Examples:

- part function
- rough dimensions
- load expectations
- environment
- interface surfaces
- materials
- fabrication constraints

### Design Module

A domain-specific generator for one class of parts.

Examples:

- bracket generator
- adapter generator
- enclosure generator
- fixture generator

### Check Pipeline

Runs deterministic checks before output is accepted.

Examples:

- minimum wall thickness
- hole spacing
- printable overhang risk
- bounding box fits selected machine
- fastener clearance
- coarse load plausibility

### Iteration Loop

Allows the user to adjust parameters and rerun the design pipeline.

The loop should have explicit stopping behavior:

- user stop button
- iteration limit
- time limit
- fail-with-report when checks cannot pass

### Fabrication Guide

Produces human-readable build instructions:

- material list
- required tools
- print or machining settings
- assembly steps
- safety warnings
- inspection and test plan

## Suggested MVP Flow

```text
create workshop profile
-> describe simple part
-> choose module
-> generate parametric geometry
-> run checks
-> expose editable parameters
-> export guide
```
