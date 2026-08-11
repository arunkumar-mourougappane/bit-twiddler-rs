# Bit Twiddler

[![CI](https://github.com/arunkumar-mourougappane/bit-twiddler-rs/actions/workflows/ci.yml/badge.svg)](https://github.com/arunkumar-mourougappane/bit-twiddler-rs/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Crates.io](https://img.shields.io/crates/v/bit-twiddler.svg)](https://crates.io/crates/bit-twiddler)

A cross-platform developer toolbox built with [Tauri v2](https://tauri.app) — Rust backend, native WebView UI, no Node.js or Electron runtime required.

## Install

**Via Cargo:**

```sh
cargo install bit-twiddler
bit-twiddler
```

**Via GitHub Releases:** download the installer for your platform from the [Releases](https://github.com/arunkumar-mourougappane/bit-twiddler-rs/releases) page.

### System requirements

| Platform | Requirement |
|---|---|
| macOS | macOS 11+ (WebKit built-in) |
| Linux | `libwebkit2gtk-4.1` — `sudo apt install libwebkit2gtk-4.1-dev` |
| Windows | WebView2 (ships with Windows 10/11) |

## Tools

42 tools, grouped in the sidebar as:

| Category | Tools |
|---|---|
| **Security** | Hash (MD5/SHA-1/256/512/BLAKE3 + HMAC-SHA256), JWT decoder & signature verification, Password generator, PEM inspector, X.509 certificate inspector, Password hash (Bcrypt/Argon2id) |
| **Encoding** | Base64, URL encode/decode, HTML entities, Image ↔ Base64 data URL |
| **Data & Time** | JSON formatter, YAML ↔ JSON converter, SQL formatter, HTML/XML beautifier, Epoch converter, Unit converter |
| **Binary & Numeric** | Bit manipulator & masks, CRC calculator, Endian swapper, C-array formatter, Integer type limits, Q-format (fixed-point), Protobuf/MessagePack inspector, CIDR calculator |
| **Embedded & Circuits** | Resistor color codes, Voltage divider / Ohm's law, Baud rate error, COBS framing, Protocol reference |
| **Development** | Regex tester (with captures table & replace mode), Diff viewer, Cron expression parser, QR code generator, Markdown preview |
| **Content & Misc** | Lorem Ipsum, String inspector, Color converter (+ palette export & harmony), Case converter, Text transformer, Naming helper |
| **Reference** | HTTP status codes, MIME types |

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `/` | Focus sidebar search |
| `⌘ 1–9` / `Ctrl 1–9` | Jump to tool by position |
| `⌘ Enter` / `Ctrl Enter` | Trigger the active tool's primary action |

## Building from source

```sh
git clone https://github.com/arunkumar-mourougappane/bit-twiddler-rs.git
cd bit-twiddler-rs/src-tauri
cargo build --release
```

**Optional — rebuild Tailwind CSS** (requires the [standalone Tailwind CLI](https://github.com/tailwindlabs/tailwindcss/releases/latest) binary placed next to `Cargo.toml`):

```sh
# macOS arm64 example
curl -sLo src-tauri/tailwindcss-macos-arm64 \
  https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-macos-arm64
chmod +x src-tauri/tailwindcss-macos-arm64
cargo build --release
```

The pre-generated `ui/styles.css` is committed, so the Tailwind step is skipped when the binary is absent.

## CI

| Job | Platforms |
|---|---|
| Format & Clippy | Linux x86_64 |
| Build & Test | Linux x86_64 · macOS arm64 · Windows x86_64 |

## License

MIT — see [LICENSE](LICENSE).
