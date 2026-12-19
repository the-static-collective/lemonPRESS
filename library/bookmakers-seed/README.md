# CARPseed 001 — Bookmaker's Seed

Open [index.html](index.html) after downloading it as a file. No server, install, account or external runtime required. This is a review-branch prototype; not a live storefront or release.

## Three doors
- Invisible Store: read the original short specimen, download a standalone HTML edition, voluntarily continue.
- CARPentry: edit a manuscript, byline and visual direction; preview, export an HTML edition, or export a metaCARP-compatible score array.
- Johnny CARPseed: download a clean standalone workshop HTML file, reset to its example, with no entered manuscript or byline. Open that file offline. Keep your own manuscript separately.

Prices $1/$7/$21 are illustrative; all downloads are free in the prototype. No payment link, real sale, telemetry, accounts, hidden storage, authorization or publication. No held book source was included. Public release and reuse license for the workshop require owner disposition; creator-owned manuscripts remain separate. The visual cue is a text instruction, not an image.

## Source and evidence
- Library register: main library/README.md, observed blob 46e5b820964f8380186fd49ce7b7094ae58d238e.
- metaCARP core.js: observed blob e17ade4eb6a661a64772cd9c7fc0707fd66e5bd0. Reused native score contract; no donor code copied into the page.
- Prototype: commit 09285ec412fdc8b324a9c4c88353c4fc8fa125ec, HTML blob b91dd2b27568abae447109e9cb11920c72bd4e93.
- Seven pure assertions executed before commit; readback JavaScript parsed successfully. Actual inspected metaCARP compiler accepted readback-generated sample (2 events/4 ticks), maximum-length manuscript (6 events/20 ticks), and hostile-markup sample (2 events/4 ticks), all with external/publication authority false. HTML export escaped hostile markup. No browser/device execution, download, print, checkout, or independent offline restore observed.
- LIFEBOAT / CIRCULATION inspired clean portable copies; neither recovery runtime nor a Git bundle is embedded. Historical Palace snapshot deep-root-20261124-v3 returned no scoped library search rows; current owner-local reads used instead. No completeness implied.

## Acceptance still due
Download index.html; disconnect network; open in browser; keep book; edit and preview a unique title/body; download book and score; download clean workshop; open it and confirm neither unique title nor entered manuscript/byline appears; create another book. Compare against ordinary text-to-HTML and ZIP handoff. Connect only a verified owner-selected checkout link after approval; review live library path and actual publication rights before rollout.

Return: owner=lemonPRESS; disposition=adapted score contract + new small remainder; result=prototype commit above; method=connector-assisted + isolated V8 tests; admission:none. No new repository, infrastructure, deployment, or background runner.
