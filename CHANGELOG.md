# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.1] - 2026-08-10

### Changed

- **README** — reworked the Tools table to match the rebalanced sidebar (Security, Encoding, Data & Time, Binary & Numeric, Embedded & Circuits, Development, Content & Misc, Reference) and added the missing `Cmd`/`Ctrl`+`Enter` shortcut entry. No application changes.

## [0.2.0] - 2026-08-11

### Added

- **X.509 Certificate Inspector** — parse a PEM certificate and inspect subject, issuer, validity (with an expired badge), SANs, key/signature algorithm, and SHA-256/SHA-1 fingerprints.
- **Password Hash** — hash passwords with Bcrypt or Argon2id (with an Advanced panel for cost/memory/iterations/parallelism), and verify a password against an existing hash.
- **Image to Base64** — convert an image file to a `data:` URL with MIME detection, size stats, and a preview thumbnail; paste a `data:` URL back in to preview it.
- **Binary Inspector** — decode Protobuf wire-format or MessagePack from pasted hex or a file, with a collapsible tree for nested messages.
- JWT signature verification (HMAC/RSA/RSA-PSS/EC/EdDSA, auto-detected from the token header) and an expiry badge on the `exp` claim, in the JWT Decoder.
- BLAKE3 digest and a collapsible HMAC-SHA256 section in the Hash tool.
- UUID v7 generation, with a decoded, human-readable timestamp.
- Structured captures table and a Replace mode (`$1`/`$<name>` backreferences) in the Regex Tester.
- Tailwind-style shade/tint scale, CSS/Tailwind/SCSS export, and a harmony generator (complementary, split-complementary, triadic, analogous) in the Color Converter.
- Per-tool input history (↑/↓ recall + a dropdown) on Hash, SQL Formatter, JSON Formatter, and JWT Decoder.
- `Cmd`/`Ctrl`+`Enter` shortcut to trigger a tool's primary action.
- Copy buttons on every remaining tool output that was missing one.

### Changed

- SQL Formatter's dialect selector is now wired to the formatter (PostgreSQL, SQL Server, or generic).
- Rebalanced the sidebar now that there are 40+ tools: split the crowded "Security & Encoding" and "Low-Level" groups into six focused categories (Security, Encoding, Binary & Numeric, Embedded & Circuits, plus the existing Data & Time and Development), and folded the single-item "Network" group into Binary & Numeric.

### Fixed

- Icon-only copy buttons could disappear permanently after first use.

## [0.1.0] - 2026-06-27

### Added

- Initial release of Bit Twiddler — a cross-platform developer toolbox built with Tauri v2.

[Unreleased]: https://github.com/arunkumar-mourougappane/bit-twiddler-rs/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/arunkumar-mourougappane/bit-twiddler-rs/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/arunkumar-mourougappane/bit-twiddler-rs/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/arunkumar-mourougappane/bit-twiddler-rs/releases/tag/v0.1.0
