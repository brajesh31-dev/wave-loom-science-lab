# Wave Loom Science Lab

![Original engraved interference plate](site/art/mark.svg)

A silent, synthetic, dimensionless two-wave superposition notebook. Independent amplitude, normalized wavelength (reciprocal cycle count), and phase controls feed actual SVG curves and a numeric sample probe. The project is independently inspired by the 2017 Global Game Jam theme **Waves**, not a contest submission or acoustic instrument.

## Study workflow

Adjust A and B amplitude (0–6), cycle count (1–6 per unit interval), and phase (0–3 quarter turns). Settings are a draft until Apply is selected. Constructive and Cancellation buttons create two distinct draft settings, not a fake animation. Apply computes the sum at each of 120 samples per unit interval plus a repeated endpoint for the graph. Probe is an independent native slider over indices 0–120. Peak is the maximum absolute sampled sum; RMS is calculated over 120 unique samples.

| Study | A amplitude/cycles/phase | B amplitude/cycles/phase | Expected RMS |
| --- | --- | --- | --- |
| Opening | 4 / 2 / 0 | 3 / 3 / 0 | √12.5 ≈ 3.536 |
| Constructive | 4 / 2 / 0 | 4 / 2 / 0 | √32 ≈ 5.657 |
| Cancellation | 4 / 2 / 0 | 4 / 2 / 2 | zero to numerical tolerance |

```text
Parameter draft ── Apply ──> bounded configuration
                                 |
                         A(x) + B(x)
                                 |
                       120 unique samples
                         /              \
                three actual paths      RMS + sampled peak
                         |
                separate probe register
```

The domain is one dimensionless interval, not seconds; amplitudes are illustrative units, not calibrated measurements. No sound is generated, processed or reproduced. There is no prediction about real materials, medical uses, acoustics, structures or engineering. Undo restores up to 32 preceding applied configurations while retaining probe; Reset restores opening state and sample zero.

## Source layout

- `site/model.mjs`: normalized bounded configuration, sampling, receipts, controller.
- `site/app.mjs`: actual native input event handling, SVG path generation, probe and readouts.
- `site/style.css`, `site/art/mark.svg`: quiet instrument bench, original line-engraved artwork.
- `tests/model.test.mjs`: full 28,224 states with independent analytic RMS and independent 3,386,880 sampled values.
- `tests/browser.cjs`: real native keyboard/touch, actual path and probe geometry, draft and undo/reset, responsive overflow and custom missing route.
- `.github/workflows`: pinned verify-then-deploy and CodeQL jobs.

See [Model](docs/MODEL.md), [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md), [Provenance](docs/PROVENANCE.md), [Security](SECURITY.md), [Contributing](CONTRIBUTING.md) and [Support](SUPPORT.md).

## Local use and verification status

Serve the `site` directory with JavaScript module MIME support. No runtime dependencies, storage, credentials or remote services. Test Node 24 with `npm test`; use pinned test-only Playwright and an existing Chrome executable for browser tests. In-memory model verification passed 28,224 bounded configurations and 3,386,880 independently calculated sampled values; the [hosted native/browser tests and Pages deployment](https://github.com/brajesh31-dev/wave-loom-science-lab/actions/runs/52451577540) and [CodeQL](https://github.com/brajesh31-dev/wave-loom-science-lab/actions/runs/52451577578) passed on 29 December 2026. The [live study](https://brajesh31-dev.github.io/wave-loom-science-lab/) independently demonstrated exact constructive and cancellation receipts and probe geometry, unchanged Apply, Undo retaining the probe, and Reset. Local filesystem browser execution remains unavailable; see [verification](docs/TESTING.md) for the actual hosted and live evidence. No release or registry distribution is included.

## Code scanning coverage clarification

The final earlier [CodeQL run](https://github.com/brajesh31-dev/wave-loom-science-lab/actions/runs/52451954422) completed, but its JavaScript extraction log reported 2 of 2 files scanned while the source tree held four JavaScript files. The earlier result therefore does not establish whole-source coverage. The documented [CodeQL 2.24 extractor setting](https://codeql.github.com/docs/codeql-overview/codeql-changelog/codeql-cli-2.24.0/) and formatting-only source/test changes request analysis of all JavaScript files without altering model behavior or weakening tests. The expanded scan was subsequently verified on 29 December 2026: [CodeQL run 52464999306](https://github.com/brajesh31-dev/wave-loom-science-lab/actions/runs/52464999306) passed at `8dc0510cbfe424327557e9c70db9a4bcff3c3ffc`. Its actual log reported 4 of 4 JavaScript files, 2 of 2 Actions files and 1 of 1 HTML files scanned, with successful result upload. [Pages and browser run 52464999343](https://github.com/brajesh31-dev/wave-loom-science-lab/actions/runs/52464999343) passed at that same commit. The GitHub code-scanning list showed zero open alerts after the expanded scan; this is point-in-time evidence, not a perfect-security guarantee.
