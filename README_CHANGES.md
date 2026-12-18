# Changes in node-vscp-class

Every change that goes into a release is listed here, newest release first.
Add each change under **Unreleased** when it is made. When a release is
tagged, rename **Unreleased** to the version and date, and start a new
**Unreleased** section above it.

## Unreleased

- Leave the local .codacy/ folder out of the npm package (.npmignore; npm does not use .gitignore when .npmignore exists)

## v1.0.25 - 2026-12-18

- Class definitions: CLASS1.ENERGY_STATUS (108: Type=1 Energy price, Type=2 Energy prices published) and CLASS2.LEVEL1.ENERGY_STATUS (620), from vscp-classes

## v1.0.24 - 2026-12-01

- Regenerated class constants from vscp-classes 7ad8001
- Added VSCP_CLASS2_TIMED_WEATHER_FORECAST (1080) (0a1a696)
- eslint devDependency >=9.39.1 (1f7bafb)
- Dependabot updates: brace-expansion, js-yaml, @humanfs/node, flatted, minimatch
- Added README_CHANGES.md (fa1f458)

## v1.0.23 - 2025-02-23

- Bumped version (e456082)
- eslint  >=8.17.0  →  >=9.21.0 (d5d6470)
