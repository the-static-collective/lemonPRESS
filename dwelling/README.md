# DWELLING / format 001

**HUMKIN × webZ × lemonPRESS.** One continuous composition, one continuous visual world, one unfolding manuscript.

The book has pages. The world does not. Turning a page never interrupts or seeks the recording. Music-follow is optional; manual reading disables it. No autoplay, account, telemetry, network request, or persistent service is required.

## Play

Open index.html locally. Choose your audio, structural score JSON, optional illustration, and optional UTF-8 manuscript (one page per line). Press play. Read freely or enable music-follow. All selected files stay on the device. This is a generic reader, not a public copy of an existing edition.

## Make

Install Python 3, NumPy and ffmpeg locally. Run:

    python excavate.py recording.mp3 -o structure.json

The tool refuses to overwrite any existing output. It produces dwelling/v1 with source SHA-256, duration, method and ordered contiguous pages (start/end in seconds; RMS in dBFS). The source is decoded without modification. Each nominal minute is adjusted to a local 100 ms energy minimum within 12 seconds. These are punctuation candidates, not proven phrase boundaries. A manuscript and an illustration are independent authored projections. The current reader accepts the original pilot's compatible unversioned page map too; it does not yet authenticate the selected source against the score hash.

## Crossings

- [HUMKIN](https://github.com/the-static-collective/HUMKIN) owns music discovery and release metadata. An edition references a recording; it need not duplicate a master in Git.
- [webZ](https://github.com/the-static-collective/webZ) owns world addresses and intentional doors. A published dwelling is a world; a door must resolve to an actual released edition. Keep traversal independent of playback.
- [lemonPRESS](https://github.com/the-static-collective/lemonPRESS) owns edition identity, manuscript and print/digital lineage. This directory is the reusable format, not its first specimen.
- [metaCARP](https://github.com/the-static-collective/metaCARP) can later invoke bounded excavation and compose projections with explicit receipts. This adapter is proposed, not yet connected.

Suggested edition descriptor: edition ID, title, source digest, duration, score digest, manuscript and artwork references, ancestry, actual publication URL if verified. Distinguish archived source, available projection, and verified publication. Circulate authorized editions; do not invent a release restriction from missing metadata.

## First specimen

DWELLING 001 / Morning Blue established the format with a 32:34 continuous recording and 33 pages. The full original package (audio, art, prose, measurements and original reader) is separately preserved outside public Git. This repository includes neither private audio nor the full specimen. The original experiment remains independently usable. A generated score does not constitute music licensing or a publication receipt.

## Verification boundary

This is a source implementation. No live deployment, catalog registration, automatic workflow, or remote adapter is introduced. Browser integration and numerical regression checks remain to be run against this generalized reader/extractor. No new hosting is necessary.
