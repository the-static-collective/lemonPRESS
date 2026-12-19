# WORMHOLE PRESS 001

[Offline press source, pinned revision](https://github.com/the-static-collective/national-treasure/blob/a8d15bf0b3ecd053eb2a7d536e0d3f20c6ab7885/tools/staircase/wormhole.html) — download raw HTML and open in a browser. The existing STAIRCASE v1 generator is preserved. Print a twelve-page book or separate door card; check a six-word solution without showing it; export an unsigned local lineage receipt. No release or admission implied. The printing proof remains outstanding.

Edition address `staircase:v1:<16 or 64 lowercase hex digits>` identifies a versioned generation recipe, not a signed content address or hosted route. A 64-digit child seed is SHA-256 of UTF-8 `wormhole-press/v1\n<sorted parent 1>\n<sorted parent 2>`, with two distinct canonical addresses. Parent order does not matter; original parents are not altered. The parent list lives in the exported receipt, not recoverable from a seed alone. The existing 32-bit PRNG can collide, so distinct IDs do not guarantee distinct puzzles. Source and lineage do not confer publication rights.

No server, DNS, CI schedule or Vercel deployment. The printed road is a repository locator; a web resolver remains proposed.
