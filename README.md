<p align="center"><img src="assets/tecton-logo-light.png" alt="Tecton Geomechanics" width="420"></p>

# Tecton Geomechanics v0.5 Beta

**Wellbore geomechanics, petrophysics and borehole-image interpretation on the desktop, with a built-in interface for AI agents.**

**Website: [www.tectongeomechanics.com](https://www.tectongeomechanics.com)**

Tecton Geomechanics builds a one-dimensional mechanical earth model (1D MEM) from well logs and turns it into a safe mud weight window. It covers the full workflow, from log preparation to wellbore stability, in one program. An AI agent such as Claude, ChatGPT, Codex or Gemini can operate it through the Model Context Protocol (MCP) while you watch every change on screen.

> **Free to use. Closed source. Experimental (beta).** Results are estimates and might need revision. Read the [licence agreement](LICENSE.md) before use.
>
> **Not a replacement for professional tools.** Tecton is made for learning, teaching and research. The author has no cybersecurity expertise and **does not guarantee data security against hackers or other third parties**. Keep confidential or company data out of it, and use it at your own risk.

---

## Contents

- [Features](#features)
- [Download and install](#download-and-install)
- [Getting started](#getting-started)
- [Tutorials](#tutorials)
- [Connect an AI agent (MCP)](#connect-an-ai-agent-mcp)
- [Licence period and updates](#licence-period-and-updates)
- [Sample data: SHM-017 synthetic well](#sample-data-shm-017-synthetic-well)
- [Licence and terms of use](#licence-and-terms-of-use)
- [Third-party packages](#third-party-packages)
- [Support](#support)

---

## Features

| Module | What it does |
|---|---|
| **Data** | Load LAS 2.0 and CSV logs (array curves such as borehole images included), surveys, formation tops and calibration points (LOT, XLOT, FIT, MDT/RFT, kicks, losses). Datums, coordinate reference systems (EPSG), grid convergence and depth-reference changes. |
| **Petrophysics** | Deterministic interpretation in seven steps: inputs, shale volume, lithology (crossplots), porosity, water saturation, permeability and cut-offs, with an editable equation library. |
| **1D GM model** | Log preparation (composite logs), zonation and lithology, overburden, pore pressure (Eaton and others, with pivot-point editing), rock properties, horizontal stresses (ESR, poroelastic, calibrated to LOT/XLOT), stress path (depletion and injection) and model transfer to a planned well. |
| **Wellbore stability** | Collapse and breakdown mud weights along the well with Mohr-Coulomb, Drucker-Prager and other criteria, Kirsch near-wellbore stresses, allowed breakout width, orientation plots and lower-hemisphere plots. |
| **Stress relaxation** *(experimental)* | Viscoplastic stress relaxation (creep law J = B·tⁿ) with constants fitted to the caliper. |
| **Hydraulics and ECD** | Casing program, hole sections, bit, drill string and mud rheology; ECD, ESD and standpipe pressure. |
| **Wellbore imaging** | Acoustic and resistivity image display, manual and automatic picking of breakouts, drilling-induced tensile fractures and natural fractures, rose diagrams and the SHmax azimuth they imply. |
| **Scenarios and history** | Several models per project, every change recorded and undoable. |
| **Exports** | Figures as PNG, SVG and PDF; results as LAS, CSV and JSON. |
| **AI agent interface** | Every command is an MCP tool; changes made by the agent appear live in the application. |

Built-in help (F1) explains the theory of each module with equations and literature references.

## Download and install

Download the files from the [Releases page](https://github.com/alialdhamen1986-star/Tecton_Geomechanics_Releases/releases).

### Windows 10 or 11 (64-bit)

1. Download the installer, `Tecton-Geomechanics-0.5.0-beta-windows-x64-setup.exe`. If your browser holds the file back as "not commonly downloaded", choose **Keep** (Edge: **⋯ > Keep > Show more > Keep anyway**).
2. Open the downloaded file. Windows SmartScreen may warn about an unknown publisher, because the installer is not yet code-signed: choose **More info > Run anyway**.
3. Read the licence agreement and terms of use, choose **I accept**, then **Next** and **Install**. Administrator rights are not needed.
4. Start Tecton Geomechanics from the desktop shortcut or the Start menu.

The installer adds a desktop shortcut (it can be switched off in the wizard), a Start menu entry and an uninstaller. To remove the program, use **Settings > Apps > Installed apps > Tecton Geomechanics > Uninstall**; your projects and settings are kept.

The program is installed for the current user in `%LOCALAPPDATA%\Programs\Tecton Geomechanics`. The folder contains:

| File | Purpose |
|---|---|
| `Tecton.exe` | The desktop application. It is also the MCP server that AI agents connect to: an AI client starts it as `Tecton.exe --mcp`. |
| `gm.exe` | Command-line tool (scripting and batch work). |
| `LICENSE.md`, `README.md`, `THIRD-PARTY-NOTICES.md` | Licence, this guide and open-source notices. |
| `TECTON_FOR_AI_AGENTS.md` | Guide for AI agents: how to connect and how to work with the software. |

### macOS 12 or later (Apple Silicon)

1. Download `Tecton-Geomechanics-0.5.0-beta-macos-arm64.dmg` and open it.
2. Drag **Tecton** into **Applications**.
3. The macOS build is **not signed** by Apple. The first time, right-click (or Control-click) Tecton in Applications and choose **Open**, then **Open** again. If macOS still refuses, open **System Settings > Privacy & Security** and choose **Open Anyway**.

The MCP server is the application itself, started with `--mcp`: `/Applications/Tecton.app/Contents/MacOS/Tecton --mcp`.

### System requirements

- Windows 10/11 x64, or macOS 12+ on Apple Silicon.
- A graphics card with DirectX 11 (Windows) or Metal (macOS) support.
- 8 GB of memory recommended; borehole images need more.
- An internet connection only for updates; the program does not need one otherwise.

## Getting started

1. **Start Tecton.** On Windows use the desktop shortcut or the Start menu; you accepted the licence agreement in the installer. On macOS open Tecton from Applications and accept the licence agreement, which is shown on first start.
2. **Create a project.** On the start page choose **New project…** and save the project file (`.json`). The project is saved automatically after every change.
3. **Load data.** Drag LAS or CSV files onto the window, or use the **Data** module. Enter the datums (reference elevation, ground level or water depth), the survey and the formation tops.
4. **Build the model.** Work through the steps of the **1D GM model** module from left to right. Each tool in the ribbon opens its own window; every change re-runs the model.
5. **Check stability.** Open **Wellbore stability** for the mud weight window and the orientation plots.
6. **Calibrate.** Compare the model with the calibration points (pressure tests, LOT/XLOT, breakouts on the caliper and the image) and adjust.
7. **Export.** Export the figures and results you need.

Useful keys: **F1** help, **F5** run the model, **Ctrl+Z** undo, **Ctrl+O** open a project, **Esc** close the open window.

Display units: choose **MD/TVD**, **ft/m** and the mud-weight unit in the step bar. They apply everywhere and are kept between sessions.

## Tutorials

All tutorials use the synthetic well **SHM-017**, a separate download: `SHM-017_synthetic_well_package.zip` on the [releases page](https://github.com/alialdhamen1986-star/Tecton_Geomechanics_Releases/releases) (see [Sample data](#sample-data-shm-017-synthetic-well)). Depths in the sample are in **feet MD from the drill floor (DFE = 287.2 ft above MSL)**; the well is vertical.

### Tutorial 1: Load the well

1. Create a new project, for example `SHM-017.json`.
2. Create the well **SHM-017** and enter the datums from `SHM-017_WELL_HEADER_AND_GEOLOGY.txt`: reference DF, elevation 287.2 ft (87.5 m) above MSL, ground level 257.2 ft (78.4 m), onshore.
3. Drag `SHM-017_MAIN_LOGS.las` onto the window. The curves GR, CAL13, CAL24, RHOB, NPHI, PEF, DTC, DTS, RD, RS and TEMP are recognised by family and unit.
4. Set a vertical survey (0° inclination from surface to 4,000 ft).
5. Enter the formation tops from `SHM-017_FORMATION_TOPS.txt` (Formation L 2,405 ft to Q Basal Sand 3,742 ft).
6. Add the pressure points from `SHM-017_PRESSURE_POINTS.txt`. Use only the tests marked **VALID**.
7. Open the **Logs** view and check the data. Note the caliper enlargements in the lower Formation N and the Q Shale Marker: these are the breakouts the model should reproduce.

### Tutorial 2: Petrophysics

1. Open the **Petrophysics** module and go through its steps.
2. Shale volume from gamma ray; lithology from the neutron-density crossplot (sandstone, limestone, dolomite and anhydrite lines).
3. Porosity and water saturation (Archie with Rw = 0.026 ohm.m at reservoir temperature, from the header file).
4. Compare your results with the answer key `SHM-017_PETRO_GEOMECH_MODEL.las`.

### Tutorial 3: The 1D mechanical earth model

1. **Overburden:** integrate the density log; extrapolate above 2,500 ft with a trend.
2. **Pore pressure:** fit the normal compaction trend to the sonic in the shales and calibrate Eaton's exponent to the pressure points. The reservoirs are depleted (about 220 psi in the Formation O and 290 psi in the Formation Q), so use the pressure points rather than the shale trend in the sands.
3. **Rock properties:** dynamic to static elastic properties, UCS and friction angle from the equation library.
4. **Horizontal stresses:** effective stress ratio or poroelastic method. The sample was built with SHmax azimuth **N045E** and a strike-slip to normal-faulting regime.
5. Press **F5** to run the model.

### Tutorial 4: Wellbore stability and calibration

1. Open **Wellbore stability**. Choose a failure criterion and the allowed breakout width.
2. Compare the predicted collapse mud weight with the 9.6 ppg mud used and with the caliper: the model should predict breakouts where the hole is enlarged.
3. Open the orientation plots at a depth in the Formation N to see how the mud weight window changes with well inclination and azimuth.
4. Adjust the stresses or rock strength until the model matches the observations. Every change can be undone (Ctrl+Z).

### Tutorial 5: Borehole image

1. Drag `SHM-017_ACOUSTIC_IMAGE.las` onto the window (amplitude and travel time, 120 azimuth bins).
2. Open **Wellbore imaging**, run automatic picking over 2,500 to 4,000 ft, then review the picks.
3. The rose diagram should show breakouts at about 135°/315° and induced fractures at about 045°/225°, which implies SHmax at N045E.
4. Compare your picks with `SHM-017_IMAGE_INTERPRETATION_KEY.txt`.

### Tutorial 6: Let an AI agent build the model

Connect an AI agent with **Help > Connect AI…** (see the next section) and restart the AI client. In Tecton, create a project (**File > New project…**) and save it in the SHM-017 sample folder (**File > Save project as…**): the agent may use only the files in the project's folder. Then ask it, for example:

> "Load the logs, tops and valid pressure points from the SHM-017 files in the project folder, build the 1D geomechanical model, calibrate it to the caliper and show me the mud weight window. Explain each step and cite the sources."

Keep the application open next to the agent's window: every change appears on screen as it is made, and you can undo any of them.

## Connect an AI agent (MCP)

The MCP server is built into Tecton: an AI client starts the program with the argument `--mcp`, and it then runs as the server in place of the window. Every command of the software is a tool the agent can call.

**Easiest:** in the application, open **Help > Connect AI…** (or **Connect an AI agent…** on the start page). It detects the AI clients installed on the computer (Claude desktop, Claude Code, Codex / ChatGPT desktop, Gemini CLI, VS Code, Cursor, LM Studio), registers the server with them and runs a self-test. Restart the AI client afterwards.

**Manual registration:** add this to the client's MCP configuration (Claude desktop example, `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "geomechanics": {
      "command": "C:\\Users\\<you>\\AppData\\Local\\Programs\\Tecton Geomechanics\\Tecton.exe",
      "args": ["--mcp", "--follow-app"]
    }
  }
}
```

Replace `<you>` with your Windows user name; **Connect AI…** shows the exact command for your computer. On macOS the command is `/Applications/Tecton.app/Contents/MacOS/Tecton`.

- `--mcp` runs Tecton as the MCP server; it is always the first argument.
- `--follow-app` serves the project open in the application and follows it when you open another one.
- `--project <file.json>` serves one project file without the application window.
- `--follow-app --http <port>` serves the streamable HTTP transport at `http://127.0.0.1:<port>/mcp/<token>` for clients that only connect to remote servers. Anyone who has the full address can read and change the project: do not publish it.

**File access.** The agent may read and write files only in the folder of the open project (and its sub-folders), and only the file types each command needs (LAS, CSV, JSON, SVG and text). Network paths and links that lead elsewhere are refused. To let it use another folder, add the folder under **Connect AI… > File access > Allow another folder…**; a whole drive or your user folder cannot be added. A project saved directly in a drive root or in your user folder gives the agent no file access: save it in a folder of its own. The agent cannot open another project file; you open projects yourself.

**Safety copy.** Before the agent's first change to a project in a session, Tecton copies the project file to `<name>.backup-before-ai.json` beside it. Every change is also in the history and can be undone.

**Data access.** By default the agent receives statistics and summaries, not sample values: `curve_values`, `image_values`, `petro_crossplot` and data exports (CSV, LAS, JSON) are refused, while SVG plots are allowed. You can allow sample values under **Connect AI… > Data access**; only you can change this setting, not the agent. These limits reduce what a misled agent can do; they are not a guarantee. Information an agent reads may be sent to its provider under the provider's own terms.

The full guide for agents, with the workflow and the command reference, is in [`TECTON_FOR_AI_AGENTS.md`](TECTON_FOR_AI_AGENTS.md). Give it to your agent, or let the agent read it through the `help` tool.

## Licence period and updates

- Each release runs for **one year from its build date**. This release (v0.5 Beta) shows its expiry date under **Help > About Tecton Geomechanics**.
- The licence is renewed **only by updating** to a newer release, which carries a new year.
- **Help > Check for updates** looks for a newer release on this GitHub page. On Windows, **Download and install** downloads the new installer, updates the installed program and restarts Tecton; on macOS the new disk image opens for you to drag into Applications.
- Your projects are ordinary files on your computer. Updates and the end of a licence period never change or delete them.
- You can always download the latest release manually from the [Releases page](https://github.com/alialdhamen1986-star/Tecton_Geomechanics_Releases/releases).

## Sample data: SHM-017 synthetic well

`SHM-017_synthetic_well_package.zip` is a separate download on the [releases page](https://github.com/alialdhamen1986-star/Tecton_Geomechanics_Releases/releases); the program itself ships with no sample or demo project. The package contains a complete, internally consistent **synthetic** well:

| File | Contents |
|---|---|
| `SHM-017_WELL_HEADER_AND_GEOLOGY.txt` | Well header, datums, casing, mud, geological setting, stress regime |
| `SHM-017_MAIN_LOGS.las` | 0.5 ft logs: GR, caliper, bit size, density, neutron, PEF, compressional and shear sonic, resistivity, temperature |
| `SHM-017_ACOUSTIC_IMAGE.las` | 0.1 ft acoustic image, 120 azimuth bins: amplitude and travel time |
| `SHM-017_FORMATION_TOPS.txt` | Formation tops, fluid contacts, casing points |
| `SHM-017_PRESSURE_POINTS.txt` | 50 formation-tester pretests with quality flags |
| `SHM-017_IMAGE_INTERPRETATION_KEY.txt` | Answer key: every fracture, breakout and induced fracture |
| `SHM-017_PETRO_GEOMECH_MODEL.las` | Answer key: petrophysical and geomechanical model |
| `SHM-017_QC_*.png` | Quality-control plots |

> **Data note:** the SHM-017 data is pure synthetic data generated by **Claude Fable 5.2** (Anthropic). No measured data was used. The formations are named Formation A to Q and the header coordinates are a placeholder (0 N, 0 E).

**The SHM-017 data is entirely invented** for demonstration and training. The well, the Sahm Dome field and all formation names are fictional, and the data does not describe any real well, field, operator or location. Do not use it for any operational purpose.

## Licence and terms of use

Tecton Geomechanics is **free to use** for personal, academic, research and commercial engineering work, but it is **not open source**. In short (the [full agreement](LICENSE.md) applies):

- You may install and use it on any number of your computers, and share the unmodified official package with its licence.
- You may **not** modify, decompile, reverse engineer, or copy or reuse any part of the software (code, interface, icons, equations, help text), or use it to train a competing product.
- Each release is licensed for one year from its build date and is renewed by updating.
- **The software is experimental. Results are estimates and might need revision.** They must be reviewed by a qualified engineer and must not be the sole basis for decisions affecting well control, safety or the environment.
- **Tecton is not meant to replace professional geomechanics software.** It is a tool for learning, teaching and research.
- **No data-security guarantee.** The author has no cybersecurity expertise and does not guarantee that the software, or the data you use in it, is secure against hackers or other third parties. Keep confidential or company data out of it.
- The software is provided "as is", without warranty. The agreement is governed by the laws of the Kingdom of Saudi Arabia.

Copyright © 2026 Ali Aldhamen. All rights reserved.

## Third-party packages

Tecton Geomechanics is written in Rust and built with the open-source packages below, each used unmodified under its own licence. The full list with source links is in [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

**Main components**

| Package | Licence | Used for |
|---|---|---|
| [GPUI Kit](https://github.com/longbridge/gpui-kit) (gpui-kit, gpui-component, gpui-pre) | Apache-2.0 | User interface framework and components |
| [Lucide icons](https://github.com/lucide-icons/lucide) (via gpui-kit-assets) | ISC | Interface icons |
| [serde](https://github.com/serde-rs/serde) and [serde_json](https://github.com/serde-rs/json) | MIT OR Apache-2.0 | Project files and the MCP protocol (JSON) |
| [resvg](https://github.com/linebender/resvg) | Apache-2.0 OR MIT | SVG rendering for PNG export |
| [svg2pdf](https://github.com/typst/svg2pdf) | MIT OR Apache-2.0 | PDF export |
| [crs-definitions](https://crates.io/crates/crs-definitions) | CC0-1.0 | EPSG coordinate reference systems |
| [winresource](https://crates.io/crates/winresource) | MIT | Windows program icon and version information (build time) |

Licences of all packages used: MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, Zlib, Unicode-3.0, 0BSD, CC0-1.0, BSL-1.0, Unlicense and MPL-2.0 (one package, `option-ext`, used unmodified; its source is at https://github.com/soc/option-ext).

<details>
<summary><b>Full list of third-party packages (463)</b></summary>

| Package | Version | Licence |
|---|---|---|
| accesskit | 0.24.1 | MIT OR Apache-2.0 |
| accesskit_consumer | 0.38.0 | MIT OR Apache-2.0 |
| accesskit_macos | 0.26.3 | MIT OR Apache-2.0 |
| accesskit_windows | 0.34.0 | MIT OR Apache-2.0 |
| addr2line | 0.27.1 | Apache-2.0 OR MIT |
| adler2 | 2.0.1 | 0BSD OR MIT OR Apache-2.0 |
| aho-corasick | 1.1.5 | Unlicense OR MIT |
| annotate-snippets | 0.12.18 | MIT OR Apache-2.0 |
| anstyle | 1.0.14 | MIT OR Apache-2.0 |
| anyhow | 1.0.105 | MIT OR Apache-2.0 |
| arc-swap | 1.9.5 | MIT OR Apache-2.0 |
| arraydeque | 0.5.1 | MIT OR Apache-2.0 |
| arrayref | 0.3.9 | BSD-2-Clause |
| arrayvec | 0.7.8 | MIT OR Apache-2.0 |
| async-channel | 2.5.0 | Apache-2.0 OR MIT |
| async-executor | 1.14.1 | Apache-2.0 OR MIT |
| async-fs | 2.2.0 | Apache-2.0 OR MIT |
| async-io | 2.6.0 | Apache-2.0 OR MIT |
| async-lock | 3.5.0 | Apache-2.0 OR MIT |
| async-net | 2.0.0 | Apache-2.0 OR MIT |
| async-process | 2.5.0 | Apache-2.0 OR MIT |
| async-signal | 0.2.14 | Apache-2.0 OR MIT |
| async-task | 4.7.1 | Apache-2.0 OR MIT |
| atomic-waker | 1.1.2 | Apache-2.0 OR MIT |
| autocfg | 1.5.1 | Apache-2.0 OR MIT |
| backtrace | 0.3.77 | MIT OR Apache-2.0 |
| base62 | 2.2.6 | MIT |
| base64 | 0.22.1 | MIT OR Apache-2.0 |
| base64 | 0.23.1 | MIT OR Apache-2.0 |
| bit_field | 0.10.4 | MIT OR Apache-2.0 |
| bitflags | 1.3.2 | MIT OR Apache-2.0 |
| bitflags | 2.13.2 | MIT OR Apache-2.0 |
| block2 | 0.6.2 | MIT |
| block-buffer | 0.12.1 | MIT OR Apache-2.0 |
| blocking | 1.7.0 | Apache-2.0 OR MIT |
| bstr | 1.14.0 | MIT OR Apache-2.0 |
| bytemuck | 1.25.2 | Zlib OR Apache-2.0 OR MIT |
| bytemuck_derive | 1.12.1 | Zlib OR Apache-2.0 OR MIT |
| byteorder | 1.5.0 | Unlicense OR MIT |
| byteorder-lite | 0.1.0 | Unlicense OR MIT |
| bytes | 1.12.2 | MIT |
| cc | 1.11.3 | MIT OR Apache-2.0 |
| cfg-if | 1.0.5 | MIT OR Apache-2.0 |
| chrono | 0.4.45 | MIT OR Apache-2.0 |
| color_quant | 1.1.0 | MIT |
| concurrent-queue | 2.5.0 | Apache-2.0 OR MIT |
| const-oid | 0.10.3 | Apache-2.0 OR MIT |
| convert_case | 0.10.0 | MIT |
| core_detect | 1.0.0 | MIT OR Apache-2.0 |
| core_maths | 0.1.1 | MIT |
| core-foundation | 0.10.1 | MIT OR Apache-2.0 |
| core-foundation-sys | 0.8.7 | MIT OR Apache-2.0 |
| core-graphics | 0.24.0 | MIT OR Apache-2.0 |
| core-graphics-types | 0.2.0 | MIT OR Apache-2.0 |
| core-text | 21.0.0 | MIT OR Apache-2.0 |
| cpufeatures | 0.3.1 | MIT OR Apache-2.0 |
| crc32fast | 1.5.6 | MIT OR Apache-2.0 |
| crossbeam-deque | 0.8.8 | MIT OR Apache-2.0 |
| crossbeam-epoch | 0.9.21 | MIT OR Apache-2.0 |
| crossbeam-utils | 0.8.23 | MIT OR Apache-2.0 |
| crs-definitions | 0.6.0 | CC0-1.0 |
| crypto-common | 0.2.2 | MIT OR Apache-2.0 |
| ctor | 1.0.14 | Apache-2.0 OR MIT |
| data-url | 0.3.2 | MIT OR Apache-2.0 |
| derive_more | 2.1.1 | MIT |
| derive_more-impl | 2.1.1 | MIT |
| digest | 0.11.3 | MIT OR Apache-2.0 |
| dirs | 5.0.1 | MIT OR Apache-2.0 |
| dirs | 6.0.0 | MIT OR Apache-2.0 |
| dirs-sys | 0.4.1 | MIT OR Apache-2.0 |
| dirs-sys | 0.5.0 | MIT OR Apache-2.0 |
| dispatch2 | 0.3.1 | Zlib OR Apache-2.0 OR MIT |
| displaydoc | 0.2.7 | MIT OR Apache-2.0 |
| dunce | 1.0.5 | CC0-1.0 OR MIT-0 OR Apache-2.0 |
| dyn-clone | 1.0.20 | MIT OR Apache-2.0 |
| either | 1.19.0 | MIT OR Apache-2.0 |
| embed-resource | 3.0.12 | MIT |
| encoding_rs | 0.8.44 | (Apache-2.0 OR MIT) AND BSD-3-Clause |
| encoding_rs_io | 0.1.8 | MIT OR Apache-2.0 |
| enum-iterator | 2.3.0 | 0BSD |
| enum-iterator-derive | 1.5.0 | 0BSD |
| enumn | 0.1.14 | MIT OR Apache-2.0 |
| equivalent | 1.0.3 | Apache-2.0 OR MIT |
| errno | 0.3.15 | MIT OR Apache-2.0 |
| etagere | 0.2.15 | MIT OR Apache-2.0 |
| euclid | 0.22.14 | MIT OR Apache-2.0 |
| event-listener | 5.4.2 | Apache-2.0 OR MIT |
| event-listener-strategy | 0.5.4 | Apache-2.0 OR MIT |
| exr | 1.74.3 | BSD-3-Clause |
| fastrand | 2.5.0 | Apache-2.0 OR MIT |
| fax | 0.2.7 | MIT |
| fdeflate | 0.3.7 | MIT OR Apache-2.0 |
| find-msvc-tools | 0.1.15 | MIT OR Apache-2.0 |
| flate2 | 1.1.11 | MIT OR Apache-2.0 |
| float-cmp | 0.9.0 | MIT |
| float-ord | 0.3.2 | MIT OR Apache-2.0 |
| fluent-uri | 0.1.4 | MIT |
| flume | 0.12.0 | Apache-2.0 OR MIT |
| foldhash | 0.2.0 | Zlib |
| fontdb | 0.23.0 | MIT |
| font-types | 0.11.3 | MIT OR Apache-2.0 |
| foreign-types | 0.5.0 | MIT OR Apache-2.0 |
| foreign-types-macros | 0.2.4 | MIT OR Apache-2.0 |
| foreign-types-shared | 0.3.1 | MIT OR Apache-2.0 |
| form_urlencoded | 1.2.3 | MIT OR Apache-2.0 |
| futf | 0.1.5 | MIT OR Apache-2.0 |
| futures | 0.3.34 | MIT OR Apache-2.0 |
| futures-channel | 0.3.34 | MIT OR Apache-2.0 |
| futures-core | 0.3.34 | MIT OR Apache-2.0 |
| futures-executor | 0.3.34 | MIT OR Apache-2.0 |
| futures-io | 0.3.34 | MIT OR Apache-2.0 |
| futures-lite | 2.6.1 | Apache-2.0 OR MIT |
| futures-macro | 0.3.34 | MIT OR Apache-2.0 |
| futures-sink | 0.3.34 | MIT OR Apache-2.0 |
| futures-task | 0.3.34 | MIT OR Apache-2.0 |
| futures-util | 0.3.34 | MIT OR Apache-2.0 |
| getrandom | 0.3.4 | MIT OR Apache-2.0 |
| getrandom | 0.4.3 | MIT OR Apache-2.0 |
| gif | 0.13.3 | MIT OR Apache-2.0 |
| gif | 0.14.2 | MIT OR Apache-2.0 |
| gimli | 0.34.0 | MIT OR Apache-2.0 |
| glob | 0.3.4 | MIT OR Apache-2.0 |
| globset | 0.4.22 | Unlicense OR MIT |
| globwalk | 0.8.1 | MIT |
| gpui-base | 0.11.0 | Apache-2.0 |
| gpui-component | 0.11.0 | Apache-2.0 |
| gpui-component-macros | 0.11.0 | Apache-2.0 |
| gpui-kit | 0.11.0 | Apache-2.0 |
| gpui-kit-assets | 0.11.0 | Apache-2.0 |
| gpui-pre | 0.3.14 | Apache-2.0 |
| gpui-pre-apple | 0.3.14 | Apache-2.0 |
| gpui-pre-collections | 0.3.14 | Apache-2.0 |
| gpui-pre-derive-refineable | 0.3.14 | Apache-2.0 |
| gpui-pre-http-client | 0.3.14 | Apache-2.0 |
| gpui-pre-macos | 0.3.14 | Apache-2.0 |
| gpui-pre-macros | 0.3.14 | Apache-2.0 |
| gpui-pre-platform | 0.3.14 | Apache-2.0 |
| gpui-pre-refineable | 0.3.14 | Apache-2.0 |
| gpui-pre-scheduler | 0.3.14 | Apache-2.0 |
| gpui-pre-shared-string | 0.3.14 | Apache-2.0 |
| gpui-pre-sum-tree | 0.3.14 | Apache-2.0 |
| gpui-pre-util | 0.3.14 | Apache-2.0 |
| gpui-pre-windows | 0.3.14 | Apache-2.0 |
| gpui-pre-ztracing | 0.3.14 | Apache-2.0 |
| gpui-pre-ztracing-macro | 0.3.14 | Apache-2.0 |
| granit-parser | 1.3.0 | MIT OR Apache-2.0 |
| half | 2.7.1 | MIT OR Apache-2.0 |
| hash32 | 0.3.1 | MIT OR Apache-2.0 |
| hashbrown | 0.16.1 | MIT OR Apache-2.0 |
| hashbrown | 0.17.2 | MIT OR Apache-2.0 |
| heapless | 0.9.4 | MIT OR Apache-2.0 |
| heck | 0.5.0 | MIT OR Apache-2.0 |
| html5ever | 0.27.0 | MIT OR Apache-2.0 |
| http | 1.5.0 | MIT OR Apache-2.0 |
| http-body | 1.1.0 | MIT |
| hybrid-array | 0.4.15 | MIT OR Apache-2.0 |
| iana-time-zone | 0.1.65 | MIT OR Apache-2.0 |
| icu_collections | 2.4.0 | Unicode-3.0 |
| icu_locale_core | 2.4.0 | Unicode-3.0 |
| icu_locale_fallback | 2.4.0 | Unicode-3.0 |
| icu_locale_fallback_data | 2.4.0 | Unicode-3.0 |
| icu_normalizer | 2.4.0 | Unicode-3.0 |
| icu_normalizer_data | 2.4.0 | Unicode-3.0 |
| icu_properties | 2.4.0 | Unicode-3.0 |
| icu_properties_data | 2.4.0 | Unicode-3.0 |
| icu_provider | 2.4.0 | Unicode-3.0 |
| icu_segmenter | 2.4.0 | Unicode-3.0 |
| icu_segmenter_data | 2.4.0 | Unicode-3.0 |
| idna | 1.1.0 | MIT OR Apache-2.0 |
| idna_adapter | 1.2.2 | Apache-2.0 OR MIT |
| ignore | 0.4.35 | Unlicense OR MIT |
| image | 0.25.10 | MIT OR Apache-2.0 |
| imagesize | 0.13.0 | MIT |
| imagesize | 0.14.0 | MIT |
| image-webp | 0.2.4 | MIT OR Apache-2.0 |
| indexmap | 2.14.2 | Apache-2.0 OR MIT |
| instant | 0.1.13 | BSD-3-Clause |
| inventory | 0.3.25 | MIT OR Apache-2.0 |
| itertools | 0.11.0 | MIT OR Apache-2.0 |
| itertools | 0.13.0 | MIT OR Apache-2.0 |
| itertools | 0.14.0 | MIT OR Apache-2.0 |
| itoa | 1.0.19 | MIT OR Apache-2.0 |
| jiff | 1.0.3 | Unlicense OR MIT |
| jiff-core | 1.0.2 | Unlicense OR MIT |
| jiff-tzdb | 1.0.0 | Unlicense OR MIT |
| jiff-tzdb-platform | 1.0.0 | Unlicense OR MIT |
| kurbo | 0.11.3 | Apache-2.0 OR MIT |
| kurbo | 0.13.1 | Apache-2.0 OR MIT |
| lazy_static | 1.5.1 | MIT OR Apache-2.0 |
| lebe | 0.5.3 | BSD-3-Clause |
| libc | 0.2.191 | MIT OR Apache-2.0 |
| libm | 0.2.16 | MIT |
| link-section | 0.19.4 | Apache-2.0 OR MIT |
| linktime-proc-macro | 0.2.3 | Apache-2.0 OR MIT |
| litemap | 0.8.3 | Unicode-3.0 |
| lock_api | 0.4.14 | MIT OR Apache-2.0 |
| log | 0.4.35 | MIT OR Apache-2.0 |
| lsp-types | 0.97.0 | MIT |
| lyon_geom | 1.0.20 | MIT OR Apache-2.0 |
| lyon_path | 1.0.19 | MIT OR Apache-2.0 |
| mac | 0.1.1 | MIT OR Apache-2.0 |
| mach2 | 0.6.0 | BSD-2-Clause OR MIT OR Apache-2.0 |
| markdown | 1.0.0 | MIT |
| markup5ever | 0.12.1 | MIT OR Apache-2.0 |
| markup5ever_rcdom | 0.3.0 | MIT OR Apache-2.0 |
| memchr | 2.8.3 | Unlicense OR MIT |
| memmap2 | 0.9.12 | MIT OR Apache-2.0 |
| mime | 0.3.18 | MIT OR Apache-2.0 |
| mime_guess | 2.0.5 | MIT |
| miniz_oxide | 0.8.9 | MIT OR Zlib OR Apache-2.0 |
| miniz_oxide | 0.9.1 | MIT OR Zlib OR Apache-2.0 |
| moxcms | 0.8.1 | BSD-3-Clause OR Apache-2.0 |
| multiversion | 0.8.1 | MIT OR Apache-2.0 |
| multiversion_no_op | 1.0.0 | Apache-2.0 OR MIT |
| multiversion-macros | 0.8.1 | MIT OR Apache-2.0 |
| new_debug_unreachable | 1.0.6 | MIT |
| nohash-hasher | 0.2.0 | Apache-2.0 OR MIT |
| normpath | 1.5.2 | MIT OR Apache-2.0 |
| notify | 8.2.2 | CC0-1.0 |
| notify-types | 2.3.1 | MIT OR Apache-2.0 |
| num_cpus | 1.17.0 | MIT OR Apache-2.0 |
| num-traits | 0.2.19 | MIT OR Apache-2.0 |
| objc2 | 0.5.3 | MIT |
| objc2 | 0.6.5 | MIT |
| objc2-app-kit | 0.2.2 | MIT |
| objc2-app-kit | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-cloud-kit | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-core-data | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-core-foundation | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-core-graphics | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-core-image | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-core-services | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-core-text | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-core-video | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-encode | 4.1.0 | MIT |
| objc2-foundation | 0.2.2 | MIT |
| objc2-foundation | 0.3.2 | MIT |
| objc2-metal | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-quartz-core | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-security | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-uniform-type-identifiers | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc2-user-notifications | 0.3.2 | Zlib OR Apache-2.0 OR MIT |
| objc-sys | 0.3.5 | MIT |
| object | 0.40.0 | Apache-2.0 OR MIT |
| once_cell | 1.21.4 | MIT OR Apache-2.0 |
| option-ext | 0.2.0 | MPL-2.0 |
| parking | 2.2.1 | Apache-2.0 OR MIT |
| parking_lot | 0.12.5 | MIT OR Apache-2.0 |
| parking_lot_core | 0.9.12 | MIT OR Apache-2.0 |
| paste | 1.0.15 | MIT OR Apache-2.0 |
| pathfinder_geometry | 0.5.1 | MIT OR Apache-2.0 |
| pathfinder_simd | 0.5.7 | MIT OR Apache-2.0 |
| pdf-writer | 0.12.1 | MIT OR Apache-2.0 |
| percent-encoding | 2.3.2 | MIT OR Apache-2.0 |
| phf | 0.11.3 | MIT |
| phf_codegen | 0.11.3 | MIT |
| phf_generator | 0.11.3 | MIT |
| phf_shared | 0.11.3 | MIT |
| pico-args | 0.5.0 | MIT |
| pin-project | 1.2.0 | Apache-2.0 OR MIT |
| pin-project-internal | 1.2.0 | Apache-2.0 OR MIT |
| pin-project-lite | 0.2.18 | Apache-2.0 OR MIT |
| piper | 0.2.5 | MIT OR Apache-2.0 |
| png | 0.17.16 | MIT OR Apache-2.0 |
| png | 0.18.1 | MIT OR Apache-2.0 |
| polling | 3.11.0 | Apache-2.0 OR MIT |
| pollster | 0.4.0 | Apache-2.0 OR MIT |
| polycool | 0.4.0 | MIT OR Apache-2.0 |
| potential_utf | 0.1.6 | Unicode-3.0 |
| ppv-lite86 | 0.2.21 | MIT OR Apache-2.0 |
| precomputed-hash | 0.1.1 | MIT |
| proc-macro2 | 1.0.107 | MIT OR Apache-2.0 |
| proc-macro-crate | 3.5.0 | MIT OR Apache-2.0 |
| profiling | 1.0.18 | MIT OR Apache-2.0 |
| profiling-procmacros | 1.0.18 | MIT OR Apache-2.0 |
| proj4rs | 0.3.1 | MIT OR Apache-2.0 |
| proj4rs-geodesic | 0.2.0 | MIT OR Apache-2.0 |
| pxfm | 0.1.30 | BSD-3-Clause OR Apache-2.0 |
| qoi | 0.4.1 | MIT OR Apache-2.0 |
| quick-error | 2.0.1 | MIT OR Apache-2.0 |
| quote | 1.0.47 | MIT OR Apache-2.0 |
| rand | 0.8.8 | MIT OR Apache-2.0 |
| rand | 0.9.5 | MIT OR Apache-2.0 |
| rand_chacha | 0.9.0 | MIT OR Apache-2.0 |
| rand_core | 0.6.4 | MIT OR Apache-2.0 |
| rand_core | 0.9.5 | MIT OR Apache-2.0 |
| raw-window-handle | 0.6.2 | MIT OR Apache-2.0 OR Zlib |
| rayon | 1.12.0 | MIT OR Apache-2.0 |
| rayon-core | 1.13.0 | MIT OR Apache-2.0 |
| read-fonts | 0.39.2 | MIT OR Apache-2.0 |
| ref-cast | 1.0.27 | MIT OR Apache-2.0 |
| ref-cast-impl | 1.0.27 | MIT OR Apache-2.0 |
| regex | 1.13.2 | MIT OR Apache-2.0 |
| regex-automata | 0.4.19 | MIT OR Apache-2.0 |
| regex-syntax | 0.8.12 | MIT OR Apache-2.0 |
| resvg | 0.45.1 | Apache-2.0 OR MIT |
| resvg | 0.46.0 | Apache-2.0 OR MIT |
| rgb | 0.8.53 | MIT |
| ropey | 2.0.0-beta.1 | MIT OR Apache-2.0 |
| roxmltree | 0.20.0 | MIT OR Apache-2.0 |
| roxmltree | 0.21.2 | MIT OR Apache-2.0 |
| rustc_version | 0.4.1 | MIT OR Apache-2.0 |
| rustc-demangle | 0.1.28 | MIT OR Apache-2.0 |
| rustc-hash | 2.1.3 | Apache-2.0 OR MIT |
| rust-embed | 8.14.0 | MIT |
| rust-embed-impl | 8.14.0 | MIT |
| rust-embed-utils | 8.14.0 | MIT |
| rust-i18n | 4.2.4 | MIT |
| rust-i18n-macro | 4.2.4 | MIT |
| rust-i18n-support | 4.2.4 | MIT |
| rustix | 1.1.6 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT |
| rustversion | 1.0.23 | MIT OR Apache-2.0 |
| rustybuzz | 0.20.1 | MIT |
| ryu | 1.0.23 | Apache-2.0 OR BSL-1.0 |
| same-file | 1.0.6 | Unlicense OR MIT |
| schemars | 1.2.3 | MIT |
| schemars_derive | 1.2.3 | MIT |
| scopeguard | 1.2.0 | MIT OR Apache-2.0 |
| seahash | 4.1.0 | MIT |
| semver | 1.0.28 | MIT OR Apache-2.0 |
| serde | 1.0.229 | MIT OR Apache-2.0 |
| serde_core | 1.0.229 | MIT OR Apache-2.0 |
| serde_derive | 1.0.229 | MIT OR Apache-2.0 |
| serde_derive_internals | 0.30.0 | MIT OR Apache-2.0 |
| serde_json | 1.0.154 | MIT OR Apache-2.0 |
| serde_repr | 0.1.21 | MIT OR Apache-2.0 |
| serde_spanned | 0.6.9 | MIT OR Apache-2.0 |
| serde_spanned | 1.1.3 | MIT OR Apache-2.0 |
| serde_urlencoded | 0.7.1 | MIT OR Apache-2.0 |
| serde-saphyr | 1.3.0 | MIT OR Apache-2.0 |
| sha1_smol | 1.0.1 | BSD-3-Clause |
| sha2 | 0.11.2 | MIT OR Apache-2.0 |
| shellexpand | 3.1.2 | MIT OR Apache-2.0 |
| shlex | 2.0.1 | MIT OR Apache-2.0 |
| signal-hook-registry | 1.4.8 | MIT OR Apache-2.0 |
| simd-adler32 | 0.3.10 | MIT |
| simdutf8 | 0.1.5 | MIT OR Apache-2.0 |
| similar | 2.7.0 | Apache-2.0 |
| simplecss | 0.2.2 | Apache-2.0 OR MIT |
| siphasher | 1.0.4 | MIT OR Apache-2.0 |
| skrifa | 0.42.1 | MIT OR Apache-2.0 |
| slab | 0.4.12 | MIT |
| slotmap | 1.1.1 | Zlib |
| smallvec | 1.16.6 | MIT OR Apache-2.0 |
| smol | 2.0.2 | Apache-2.0 OR MIT |
| smol_str | 0.3.7 | MIT OR Apache-2.0 |
| spin | 0.10.1 | MIT |
| spin | 0.9.9 | MIT |
| stable_deref_trait | 1.2.1 | MIT OR Apache-2.0 |
| static_assertions | 1.1.0 | MIT OR Apache-2.0 |
| str_indices | 0.4.4 | MIT OR Apache-2.0 |
| strict-num | 0.1.1 | MIT |
| string_cache | 0.8.9 | MIT OR Apache-2.0 |
| string_cache_codegen | 0.5.4 | MIT OR Apache-2.0 |
| strum | 0.28.0 | MIT |
| strum_macros | 0.28.0 | MIT |
| subsetter | 0.2.6 | MIT OR Apache-2.0 |
| svg_fmt | 0.4.5 | MIT OR Apache-2.0 |
| svg2pdf | 0.13.0 | MIT OR Apache-2.0 |
| svgtypes | 0.15.3 | Apache-2.0 OR MIT |
| svgtypes | 0.16.2 | Apache-2.0 OR MIT |
| syn | 2.0.119 | MIT OR Apache-2.0 |
| syn | 3.0.10 | MIT OR Apache-2.0 |
| synstructure | 0.14.0 | MIT |
| sys-locale | 0.3.2 | MIT OR Apache-2.0 |
| taffy | 0.15.1 | MIT |
| target-features | 0.1.6 | MIT OR Apache-2.0 |
| tendril | 0.4.3 | MIT OR Apache-2.0 |
| thiserror | 2.0.21 | MIT OR Apache-2.0 |
| thiserror-impl | 2.0.21 | MIT OR Apache-2.0 |
| tiff | 0.11.3 | MIT |
| tiny-skia | 0.11.4 | BSD-3-Clause |
| tiny-skia-path | 0.11.4 | BSD-3-Clause |
| tinystr | 0.8.5 | Unicode-3.0 |
| tinyvec | 1.13.3 | Zlib OR Apache-2.0 OR MIT |
| toml | 0.8.23 | MIT OR Apache-2.0 |
| toml | 1.2.3+spec-1.1.0 | MIT OR Apache-2.0 |
| toml_datetime | 0.6.11 | MIT OR Apache-2.0 |
| toml_datetime | 1.1.3+spec-1.1.0 | MIT OR Apache-2.0 |
| toml_edit | 0.22.27 | MIT OR Apache-2.0 |
| toml_edit | 0.25.21+spec-1.1.0 | MIT OR Apache-2.0 |
| toml_parser | 1.1.7+spec-1.1.0 | MIT OR Apache-2.0 |
| toml_write | 0.1.2 | MIT OR Apache-2.0 |
| toml_writer | 1.2.0+spec-1.1.0 | MIT OR Apache-2.0 |
| tracing | 0.1.44 | MIT |
| tracing-attributes | 0.1.31 | MIT |
| tracing-core | 0.1.36 | MIT |
| triomphe | 0.1.17 | MIT OR Apache-2.0 |
| ttf-parser | 0.25.1 | MIT OR Apache-2.0 |
| typenum | 1.20.1 | MIT OR Apache-2.0 |
| unicase | 2.10.0 | MIT OR Apache-2.0 |
| unicode-bidi | 0.3.18 | MIT OR Apache-2.0 |
| unicode-bidi-mirroring | 0.4.0 | MIT OR Apache-2.0 |
| unicode-ccc | 0.4.0 | MIT OR Apache-2.0 |
| unicode-id | 0.3.7 | MIT OR Apache-2.0 |
| unicode-ident | 1.0.27 | (MIT OR Apache-2.0) AND Unicode-3.0 |
| unicode-linebreak | 0.1.5 | Apache-2.0 |
| unicode-properties | 0.1.5 | (MIT OR Apache-2.0) AND Unicode-3.0 |
| unicode-script | 0.5.9 | MIT OR Apache-2.0 |
| unicode-segmentation | 1.13.3 | MIT OR Apache-2.0 |
| unicode-vo | 0.1.0 | MIT OR Apache-2.0 |
| unicode-width | 0.2.3 | MIT OR Apache-2.0 |
| url | 2.5.9 | MIT OR Apache-2.0 |
| usvg | 0.45.1 | Apache-2.0 OR MIT |
| usvg | 0.46.0 | Apache-2.0 OR MIT |
| utf_types | 1.0.0 | Apache-2.0 OR MIT |
| utf-8 | 0.7.6 | MIT OR Apache-2.0 |
| utf8_iter | 1.1.0 | Apache-2.0 OR MIT |
| uuid | 1.29.3 | Apache-2.0 OR MIT |
| version_check | 0.9.5 | MIT OR Apache-2.0 |
| vswhom | 0.1.0 | MIT |
| vswhom-sys | 0.1.3 | MIT |
| waker-fn | 1.2.0 | Apache-2.0 OR MIT |
| walkdir | 2.5.1 | Unlicense OR MIT |
| web-time | 1.1.0 | MIT OR Apache-2.0 |
| weezl | 0.1.12 | MIT OR Apache-2.0 |
| which | 8.0.6 | MIT |
| winapi-util | 0.1.11 | Unlicense OR MIT |
| windows | 0.58.0 | MIT OR Apache-2.0 |
| windows | 0.62.2 | MIT OR Apache-2.0 |
| windows_x86_64_msvc | 0.52.6 | MIT OR Apache-2.0 |
| windows-collections | 0.3.2 | MIT OR Apache-2.0 |
| windows-core | 0.58.0 | MIT OR Apache-2.0 |
| windows-core | 0.62.2 | MIT OR Apache-2.0 |
| windows-future | 0.3.2 | MIT OR Apache-2.0 |
| windows-implement | 0.58.0 | MIT OR Apache-2.0 |
| windows-implement | 0.60.2 | MIT OR Apache-2.0 |
| windows-interface | 0.58.0 | MIT OR Apache-2.0 |
| windows-interface | 0.59.3 | MIT OR Apache-2.0 |
| windows-link | 0.2.1 | MIT OR Apache-2.0 |
| windows-numerics | 0.3.1 | MIT OR Apache-2.0 |
| windows-registry | 0.6.1 | MIT OR Apache-2.0 |
| windows-result | 0.2.0 | MIT OR Apache-2.0 |
| windows-result | 0.4.1 | MIT OR Apache-2.0 |
| windows-strings | 0.1.0 | MIT OR Apache-2.0 |
| windows-strings | 0.5.1 | MIT OR Apache-2.0 |
| windows-sys | 0.61.2 | MIT OR Apache-2.0 |
| windows-targets | 0.52.6 | MIT OR Apache-2.0 |
| windows-threading | 0.2.1 | MIT OR Apache-2.0 |
| winnow | 0.7.15 | MIT |
| winnow | 1.0.5 | MIT |
| winreg | 0.56.0 | MIT |
| winresource | 0.1.34 | MIT |
| writeable | 0.6.4 | Unicode-3.0 |
| write-fonts | 0.48.1 | MIT OR Apache-2.0 |
| xml5ever | 0.18.1 | MIT OR Apache-2.0 |
| xmlwriter | 0.1.0 | MIT |
| yoke | 0.8.4 | Unicode-3.0 |
| yoke-derive | 0.8.4 | Unicode-3.0 |
| zed-font-kit | 0.14.1-zed | MIT OR Apache-2.0 |
| zerocopy | 0.8.66 | BSD-2-Clause OR Apache-2.0 OR MIT |
| zerocopy-derive | 0.8.66 | BSD-2-Clause OR Apache-2.0 OR MIT |
| zerofrom | 0.1.8 | Unicode-3.0 |
| zerofrom-derive | 0.1.8 | Unicode-3.0 |
| zerotrie | 0.2.5 | Unicode-3.0 |
| zerovec | 0.11.9 | Unicode-3.0 |
| zerovec-derive | 0.11.7 | Unicode-3.0 |
| zmij | 1.0.23 | MIT |
| zune-core | 0.4.12 | MIT OR Apache-2.0 OR Zlib |
| zune-core | 0.5.3 | MIT OR Apache-2.0 OR Zlib |
| zune-inflate | 0.2.54 | MIT OR Apache-2.0 OR Zlib |
| zune-jpeg | 0.4.21 | MIT OR Apache-2.0 OR Zlib |
| zune-jpeg | 0.5.15 | MIT OR Apache-2.0 OR Zlib |

</details>

## Support

Report problems and suggestions on the [Issues page](https://github.com/alialdhamen1986-star/Tecton_Geomechanics_Releases/issues). Include the version (Help > About), the operating system and, if the program stopped, the file `crash.log` from `%APPDATA%\Geomechanics` (Windows). Do not attach confidential well data.
