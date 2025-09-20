# Ghostty Architecture Deep Dive
_Last updated: 2025-09-17 05:23  (America/Los_Angeles)_

> **Scope:** This document synthesizes Ghostty’s repository structure and public documentation into a practical, engineer‑focused architecture overview. It emphasizes the core Zig engine, rendering stack, platform frontends, configuration system, and extensibility via `libghostty`.

---

## 1) High‑Level Overview

Ghostty is a **cross‑platform terminal emulator** with a **shared Zig core** and **native platform frontends**. It focuses on **GPU‑accelerated rendering**, **standards‑compliant emulation**, and a **native feel** on each OS. The core provides the terminal engine (screen model, parser, input), rendering abstraction, and configuration, while each platform (macOS, Linux/GTK) supplies the windowing/runtime glue and native UI.

**Design goals**
- Competitive performance without sacrificing features or native UX.
- Strict compatibility with de‑facto terminal standards (xterm‑style control sequences).
- Modern opt‑in capabilities (tabs/splits, command palette, rich keybinds, shell integration).

**Key technologies**
- **Language:** Zig for the shared core; Swift/SwiftUI on macOS; GTK on Linux.
- **Rendering:** Metal (macOS), OpenGL (Linux).
- **Text shaping:** CoreText on macOS; FreeType + HarfBuzz + Fontconfig on Linux.
- **Distribution/build:** Zig build system, with pinned Zig compiler versions per release.

---

## 2) Repository Map (top level)

```
/src/              # Zig core and platform bindings
/macos/            # macOS Swift/SwiftUI app and Metal integration
/flatpak, /snap/   # Linux packaging
/pkg, /nix/        # Other packaging manifests
/include/          # C headers for libghostty
/test/             # Tests
/example/          # Examples and sample configs
/dist/             # Build artifacts / release helpers
```
(See the repo for the full and current layout.)

---

## 3) Core Components (Zig)

### 3.1 Terminal Engine
- **Parser & State Machine:** VT/xterm control‑sequence parsing drives a terminal **screen model** (grid, attributes, scrollback). Behavior targets explicit standards first (ECMA‑48), then xterm compatibility, then other popular terminals.
- **Input Handling:** Converts OS key/mouse events to terminal escape sequences, honoring modifiers, mode flags, and keybind layers.
- **I/O Model:** A **dedicated I/O thread** minimizes jitter under heavy throughput (e.g., `cat` large files).

### 3.2 Rendering Abstraction
- The core defines a rendering interface implemented per‑platform:
  - **Metal (macOS)** – direct GPU rendering, including ligatures, with CoreText for font discovery/shaping.
  - **OpenGL (Linux)** – GPU pipeline coupled with Fontconfig/FreeType rasterization and HarfBuzz shaping.
- Glyphs are shaped (HB/CoreText), cached in atlases, and drawn into the terminal grid with color/attribute layers.
- Frame scheduling adapts to visibility and focus to reduce unnecessary work (e.g., deprioritize obscured/non‑focused surfaces).

### 3.3 Configuration System
- Human‑readable config files power **hundreds of options** (fonts, features, theming, behavior). Options are hot‑reloadable in many cases and can be set per‑profile.
- Platform‑specific toggles exist (e.g., FreeType hinting flags on Linux).

### 3.4 Command & Keybind Layer
- A uniform **action registry** (e.g., new terminal, focus movement, copy/paste, selection transforms) is mapped to user keybindings.
- A **command palette** exposes most actions for discoverability and rapid execution.

### 3.5 Crash Reporting
- Crash reports are generated locally in **Sentry envelope** format and are **not automatically transmitted**. A CLI is provided for listing/sending if the user opts in.

---

## 4) Platform Frontends

### 4.1 macOS (SwiftUI + Metal)
- A native SwiftUI app handles windowing, menus, preferences, and integrates the Metal renderer.
- The Swift code **links to `libghostty`** (C ABI) and drives the Zig core from a native `main()`.
- CoreText provides font discovery; shaping integrates with CoreText/HarfBuzz where appropriate.

### 4.2 Linux (GTK + OpenGL)
- A GTK frontend manages windows, tabs, and pane splits.
- The renderer uses OpenGL with **Fontconfig + FreeType + HarfBuzz** for font discovery, rasterization, and complex script shaping.
- Packaging is provided via Flatpak/Snap; distro builds may pin specific Zig versions.

> **Windows:** Not yet supported (PowerShell/CMD/WSL noted on roadmap).

---

## 5) Rendering & Text Pipeline (per frame)

1. **Input events** arrive from the OS; keybinds may intercept to trigger actions.
2. **PTY data** updates the terminal model; dirty cells/regions are tracked.
3. **Text shaping** runs per line/cluster:
   - macOS: CoreText shaping, ligatures, features per font.
   - Linux: HarfBuzz produces glyph ids/positions; FreeType rasterizes; Fontconfig selects fallback faces.
4. **Glyph cache/atlas** updated; renderer emits draw calls (Metal/OpenGL).
5. **Frame throttling** adapts to focus/visibility to conserve CPU/GPU.

---

## 6) Multiplexing & Windowing

- **Within‑app multiplexing:** windows, tabs, and pane splits are first‑class UI features.
- **Shell‑level multiplexing:** external tools like `tmux` remain compatible; Ghostty does not replace server‑style remote sessions, but its splits/tabs cover many workflows.

---

## 7) Extensibility: `libghostty` (Embeddable Terminal)

- The **C‑compatible library** exposes an embeddable terminal surface and API to integrate Ghostty’s core in other apps.
- The macOS app itself is a consumer of `libghostty`; additional cross‑platform consumers are on the roadmap.

**Common use cases**
- Embedding terminals in IDEs/tooling.
- Multi‑pane developer dashboards.
- Custom kiosk/ops consoles with tight control over input/output and theming.

---

## 8) Configuration & Theming

- Config lives in standard XDG/macOS locations and supports **profiles**, **themes**, per‑action keybinds, and shell‑integration toggles.
- Theming supports **hundreds of presets** with auto‑switching on system light/dark mode.
- Notable Linux‑only font options: FreeType hinting/autohint/monochrome flags. macOS uses CoreText and ignores those flags.

---

## 9) Build, Toolchain, and Packaging

- The build is driven by **Zig**; each Ghostty release **pins a specific Zig version** to avoid language/toolchain drift.
- macOS builds use Xcode/SwiftPM for the app layer; Zig produces the core/lib artifacts and Metal shaders.
- Linux builds target GTK/OpenGL; Flatpak/Snap recipes are present; FreeType/HarfBuzz/Fontconfig are required at runtime.

**Developer workflow (high level)**
1. Install the **exact** Zig version required by the current tag.
2. `zig build` (core/lib); run platform frontend project (Swift/GTK) against the produced artifacts.
3. Run tests under `/test` and manual UI checks.
4. Package via the appropriate target (DMG, Flatpak/Snap, etc.).

---

## 10) Security & Privacy Notes

- **Crash reports** are local by default and may contain stack memory; users decide if/where to upload.
- **No phone‑home telemetry** is described in public docs; shell integration is opt‑in and user‑visible.

---

## 11) Architectural Trade‑offs & Rationale

- **Zig core + native UIs:** Retains performance and tight control over memory/layout while delivering first‑class, platform‑idiomatic UX.
- **Metal/OpenGL split:** Lets each OS use the most practical GPU API. Metal enables excellent macOS performance and text quality; OpenGL broadens Linux compatibility.
- **Direct shaping stacks:** CoreText on macOS for fidelity and speed; HarfBuzz on Linux for correctness and complex‑script support.
- **In‑app multiplexing vs tmux:** Ghostty offers splits/tabs that feel native; tmux remains valuable for remote/persistent sessions.

---

## 12) Integration Patterns (for app builders)

If you want to **build on top of Ghostty** or embed it:

- Use `libghostty` to render terminals inside your app. Drive it with your windowing toolkit (SwiftUI/AppKit, GTK, Qt, etc.).
- Provide your own **keybinding schema** and forward events to the core.
- Persist **profiles** and **themes** in your app’s settings; surface the **command palette** for discoverability.
- For Linux, package consistent **FreeType/HarfBuzz** versions; test under fractional scaling and various DPI.
- On macOS, integrate **Metal** command buffers into your rendering loop and adopt **CoreText** feature toggles if you expose fine‑grained font configuration.

---

## 13) Operational Notes for Power Users

- Prefer native **shell integration** to unlock prompt‑aware features.
- Use the **command palette** to discover and bind actions.
- Balance performance and fidelity with **font hinting** (Linux) and **ligature** options; measure perf with long `stdout` streams.
- Keep **Zig toolchain** and **GPU drivers** aligned with the versions recommended by the current release notes.

---

## 14) Roadmap Signals (public)

- Native platform polish (settings UI, parity between GTK/macOS).
- Broader `libghostty` support and embedders.
- Windows support (PowerShell/CMD/WSL) after core parity.

---

## 15) Pointers to Source & Docs

- GitHub repo (readme/roadmap, libghostty, language split, perf notes)
- Docs: Features (GPU acceleration, themes, ligatures), Configuration (reference & FreeType flags), Shell Integration, Release Notes (Command Palette, security fixes), Build from Source (pinned Zig).

---

## 16) Appendix: Sequence Sketches

### Render frame
```
OS events ──▶ keybind layer ──▶ actions
               │
               └─▶ PTY read ──▶ terminal model diff ──▶ shape text (HB/CoreText)
                                                      └─▶ glyph cache/atlas ──▶ GPU draw (Metal/OpenGL)
```
### macOS embedding
```
SwiftUI/AppKit ──▶ libghostty (C ABI) ──▶ Zig core
         ▲                                  │
         └────────── Metal view ────────────┘
```
