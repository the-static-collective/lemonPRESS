# MANGALIZE 006 — The Living Library

Status: draft offline planner, not a renderer or a publication.

## Run
Node 18+; no dependencies, external generation, deployment, scheduler or workflow.
```sh
node tools/living_library.mjs selftest
node tools/living_library.mjs plan inventory.json story.json candidate.json
```
Keep real source bodies, Drive file identifiers and asset inventories local/private.
This repository receives no new private source data.

Inventory records have unique id, explicit tags, review state, rights state, optional
sha256 and status. Only full tag matches with verified review, reuse-approved
rights and a declared SHA-256 may become reuse candidates. The planner does not
verify the underlying pixel bytes; a downstream gate must. Reserve assets remain
unselected. Partial or unverified matches stay in REVIEW_DONOR. Missing art is
capped at three requests; further gaps remain visible as deferred. No paid
generation is triggered.

Story records have title, source locator, ordered beats with unique id, source
anchor, physical action, tags and optional meter. Adaptation decisions are
authored, not silently inferred by the planner.

## Recovered organs / integration boundaries
- FASTTRANCH: human-reviewed dramatic function and minimal missing-panel delta.
- Manga Engine 001: ordinary action first, panel rhythm, delayed overlay.
- lemonPRESS experiment/manga-index-001: ordered source issue assemblies.
- lemonPRESS experiment/manga-remix-001: exact admitted pixel parents and remix.
- lemonPRESS manga-press-001: ordered edition / structural print plan.
- Haunted Blender integration/mangalize-005-presentation-ground:
  verified foreign page, bounded harvest, promotion, placement, pixel execution,
  presentation. These are separate permissions and operations.
- Humkin: optional reference to a song or motif; no audio mapping asserted.

Candidate output does not yet match the downstream edition schema. To continue,
review donor bytes, semantic fit, continuity and rights, prepare exact admitted
page records, then invoke the existing press/Blender interfaces. Do not bypass
their local verification. No automatic provider generation or print output is
implemented here.

This is a small, additive experiment on main ancestry, rather than a merge of
divergent production branches. Source inventories and any candidate decisions
stay external. Repeated identical output is idempotent; conflicting output
refuses overwrite.
