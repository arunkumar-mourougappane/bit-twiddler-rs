# Bit Twiddler v0.2.0 — 2026-08-11

## What's new

### New tools

- **X.509 Certificate Inspector** — parse a PEM certificate and inspect subject, issuer, validity (with an expired badge), SANs, key/signature algorithm, and SHA-256/SHA-1 fingerprints.
- **Password Hash** — hash passwords with Bcrypt or Argon2id (with an Advanced panel for cost/memory/iterations/parallelism), and verify a password against an existing hash.
- **Image to Base64** — convert an image file to a `data:` URL with MIME detection, size stats, and a preview thumbnail; paste a `data:` URL back in to preview it.
- **Binary Inspector** — decode Protobuf wire-format or MessagePack from pasted hex or a file, with a collapsible tree for nested messages.

### Improvements

- **JWT Decoder** — added signature verification (HMAC/RSA/RSA-PSS/EC/EdDSA, auto-detected from the token header) and an expiry badge on the `exp` claim.
- **Hash** — added BLAKE3 and a collapsible HMAC-SHA256 section.
- **SQL Formatter** — the dialect selector is now wired to the formatter (PostgreSQL, SQL Server, or generic).
- **Regex Tester** — added a structured captures table, a Replace mode with `$1`/`$<name>` backreferences, and a visible match-count badge.
- **Color Converter** — added a Tailwind-style shade/tint scale, export as CSS variables/Tailwind config/SCSS, and a harmony generator (complementary, split-complementary, triadic, analogous).
- **UUID Generator** — added UUID v7 with a decoded, human-readable timestamp.
- Added per-tool input history (↑/↓ recall + a dropdown) to Hash, SQL Formatter, JSON Formatter, and JWT Decoder.
- Added a `Cmd`/`Ctrl`+`Enter` shortcut to trigger a tool's primary action.
- Added copy buttons to every remaining tool output that was missing one, and fixed a bug where icon-only copy buttons could disappear after first use.
- Rebalanced the sidebar now that there are 40+ tools: split the crowded "Security & Encoding" and "Low-Level" groups into six focused categories (Security, Encoding, Binary & Numeric, Embedded & Circuits, plus the existing Data & Time and Development), and folded the single-item "Network" group into Binary & Numeric.

## Installation

Download the installer for your platform from the assets below, or install via Cargo:

```sh
cargo install bit-twiddler
```

## System requirements

| Platform | Requirement |
|---|---|
| macOS | macOS 11+ (WebKit built-in) |
| Linux | `libwebkit2gtk-4.1` — install with `sudo apt install libwebkit2gtk-4.1-dev` |
| Windows | WebView2 (ships with Windows 10/11) |
