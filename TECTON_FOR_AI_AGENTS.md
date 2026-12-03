# Tecton Geomechanics: guide for AI agents

This file teaches an AI agent (Claude, ChatGPT, Codex, Gemini or any other MCP client) how to connect to Tecton Geomechanics v0.5 Beta and how to work with it. A user can paste it into the agent's instructions or project knowledge. The same content, kept current with the running version, is available from the server itself through the `help` tool (topic `agent`) and the resource `gm://knowledge`.

## 1. What the software is

Tecton Geomechanics is a desktop program for wellbore geomechanics. It builds a one-dimensional mechanical earth model (1D MEM) from well logs and computes the safe mud weight window. It has the modules Data, Petrophysics, 1D GM model, Wellbore stability, Stress relaxation (experimental), Hydraulics and ECD, and Wellbore imaging.

There are two programs built on the same engine:

- `Tecton.exe` (Windows) or `Tecton.app` (macOS): the desktop application the user works in. It is also the Model Context Protocol server: an AI client starts it with the argument `--mcp`, and it then runs as the server in place of the window. Every command of the software is one MCP tool.
- `gm`: the command-line tool (`gm commands`, `gm call <command> '<json>' --project <file>`).

The application and the MCP server operate on the same project file. Every change the agent makes appears in the application at once, is recorded in the history with the actor "ai", and can be undone with `undo`. The user may be editing the same project by hand at the same time.

## 2. How to connect

### Automatic (recommended)

In the application: **Help > Connect AI…** (or **Connect an AI agent…** on the start page). It registers the server with the AI clients found on the computer (Claude desktop, Claude Code, Codex CLI and the ChatGPT desktop app, Gemini CLI, VS Code, Cursor, LM Studio), keeps other servers' entries, backs up each file before changing it, and runs a self-test. Restart the client afterwards.

### Manual

The server speaks MCP over standard input and output.

| Platform | Command |
|---|---|
| Windows | `C:\Users\<you>\AppData\Local\Programs\Tecton Geomechanics\Tecton.exe --mcp` (replace `<you>` with the Windows user name; **Connect AI…** shows the exact path) |
| macOS | `/Applications/Tecton.app/Contents/MacOS/Tecton --mcp` |

Arguments, after `--mcp`:

- `--follow-app`: serve the project open in the application, and follow it when the user opens another one. Use this in almost every case.
- `--project <file.json>`: serve one project file without the application window.
- `--follow-app --http <port>`: streamable HTTP transport at `http://127.0.0.1:<port>/mcp/<token>`, for clients that only reach remote servers. The random token is the access control; anyone who has the full address can read and change the project.

Claude desktop (`claude_desktop_config.json`), Cursor, LM Studio and similar JSON configurations:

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

Claude Code:

```
claude mcp add geomechanics -- "C:\Users\<you>\AppData\Local\Programs\Tecton Geomechanics\Tecton.exe" --mcp --follow-app
```

Codex CLI (`~/.codex/config.toml`):

```toml
[mcp_servers.geomechanics]
command = "C:\\Users\\<you>\\AppData\\Local\\Programs\\Tecton Geomechanics\\Tecton.exe"
args = ["--mcp", "--follow-app"]
```

Gemini CLI (`~/.gemini/settings.json`): the same `mcpServers` block as Claude desktop.

VS Code (user `mcp.json`):

```json
{ "servers": { "geomechanics": { "type": "stdio", "command": "C:\\Users\\<you>\\AppData\\Local\\Programs\\Tecton Geomechanics\\Tecton.exe", "args": ["--mcp", "--follow-app"] } } }
```

Check the connection with `project_summary`. If it reports no project, ask the user to open or create one in the application.

## 3. Rules for the agent

1. **Read before you change.** Call `project_summary` and `well_info` (and `mem_get_config` / `petro_get_config` for model settings) before changing anything. The user may have changed the project by hand since your last call.
2. **Consult the technical reference before explaining.** Use `help` (by topic or search) before explaining theory or results, state the equations and the effect of their inputs, and cite the sources the reference gives (author, year).
3. **Work in the standard order** (section 4). Each step depends on the ones before it.
4. **Units.** Commands take and return SI values (depths in metres, pressures in Pa unless a `unit` argument is given). `import_csv`, `set_survey` and the image commands accept `depth_unit` (m or ft); LAS files carry their own units. Mud weights accept ppg, sg and other units through `emw_unit` / `unit`. Convert carefully: the user usually reads feet and ppg.
5. **Scenarios.** Only the active scenario can be modelled. Check `scenario_list`; activate or create the scenario you need. Do not modify a locked scenario.
6. **Show, then keep or revert.** To demonstrate the effect of a parameter: inspect (`mem_summary`), change (`mem_configure`), recompute (`mem_run`), report the difference, then `undo` if the user does not want to keep it.
7. **Data access.** At the level `summaries` (the default), `curve_values`, `image_values`, `petro_crossplot` and data exports (CSV, LAS, JSON) are blocked and you receive statistics only; SVG plots are allowed. Only the user can change the level (Connect AI… > Data access). Do not ask the user to work around it.
   **File access.** Every `path` you give is checked: only the folder of the open project (relative paths start there) and the folders the user allowed under Connect AI… > File access, and only the file types the command needs (`import_las`: .las/.txt; `import_csv`, `set_survey`, `neutron_chart_set`: .csv/.txt; `export`: .csv/.las/.svg/.json; `export_picks`: .csv; `export_rose`: .csv/.svg; `hemisphere`: .svg; `project_save`: .json). Network paths are refused. `project_load` is not available to you: ask the user to open another project in Tecton. If a file is elsewhere, ask the user to copy it into the project folder or to allow its folder. Before your first change in a session the project file is copied to `<name>.backup-before-ai.json`.
8. **Results are estimates.** The software is experimental. Present results as model estimates that need review against field data by a qualified engineer, never as instructions for well operations.
9. **Ask before destructive actions** such as `well_delete`, `scenario_delete`, `project_save` to another file or deleting picks and points, unless the user asked for them.

## 4. Workflow

**Load a well:** `well_create` (name, datums, location) → `import_las` / `import_csv` → `set_survey` → `set_tops` (or `marker_depth_set`) → `add_points` (pressure tests, LOT/XLOT/FIT, kicks, losses).

**Petrophysics:** `petro_get_config` → `petro_configure` and `petro_rock_set` → `petro_run` → `petro_summary` (and `petro_crossplot` for the lithology crossplots).

**1D geomechanical model:** `mem_get_config` → `mem_configure` (overburden, pore pressure, rock properties, horizontal stresses, failure criterion, breakout limit) → `mem_run` → `mem_summary`. Inspect the inputs of each step with `inputs_list` and redirect them with `set_input` or `set_curve_source`.

**Wellbore stability:** `stability_point`, `hemisphere` and `kirsch_stresses` at chosen depths and orientations; `breakout_limit_set` for the allowed breakout width.

**Borehole images:** `image_list` → `auto_pick` → `pick_review` → `picks_list` / `picks_stats` (rose diagrams and the SHmax azimuth they indicate).

**Stress relaxation (experimental):** `relax_set` → `relax_fit` → `relax_summary`.

**Hydraulics:** `set_casing_program` → `set_hole_section` → `hydraulics_run`.

**Planned wells:** `stretch_to_target`, `transfer_model` or `scenario_transfer`.

**Output:** `export` (csv, las, svg, json), `export_picks`, `export_rose`, `project_save`.

**Audit:** `history`, `undo`.

## 5. Model configuration

`mem_configure` merges the keys given into the well's configuration: depth range `top_md`, `base_md`, `step`, and the keys of each topic (see `help`, topics `overburden`, `pore-pressure`, `rock-properties`, `horizontal-stresses`, `stability`). `mem_get_config` returns the complete configuration.

Output curves of `mem_run`: GR, VSH, RHOB, DT, DTN (normal compaction trend), SV, PN (hydrostatic pressure), PP, SHMIN, SHMAX, UCS, FANG, TSTR, YME, YME_DYN, PR, BIOT, GR_BASE, ROCK, COLLAPSE, BREAKDOWN, BO_THETA, FRAC_THETA, every pressure and stress also as `_EMW`, and MW_MIN_EMW and MW_MAX_EMW. The provenance record lists the methods, equations (with version) and calibration results used.

## 6. Example session

User: "Build the geomechanical model of SHM-017 from the sample folder and show me the mud weight window."

1. `project_summary`: check the open project and existing wells.
2. `help` with topic `software`, then `well-data`: confirm the conventions.
3. `well_create` with datums from the header file (DF 87.5 m above MSL, ground level 78.4 m, onshore).
4. `import_las` with `SHM-017_MAIN_LOGS.las`; `set_survey` with a vertical well; `set_tops` from the tops file (convert ft to m); `add_points` with the VALID pressure tests (unit psi).
5. `mem_configure` and `mem_run`; `mem_summary` at the depths of the shales with caliper enlargement.
6. Compare COLLAPSE with the 9.6 ppg mud and the caliper; adjust; explain with citations from `help`.
7. Report the mud weight window zone by zone, with the caveat that the results are estimates that need engineering review.

## 7. Licence

Tecton Geomechanics is free to use, closed source and experimental. Its output must be reviewed by a qualified engineer. The agent acts on the user's behalf and under the user's responsibility (licence agreement, section 6). Do not attempt to read, extract or reproduce the program code, and do not try to bypass the licence period or the data-access setting.

## 8. Command reference
- `project_summary`: Wells, curves, tops, points and model status. No arguments.
- `project_save`: Save the project. Args: path.
- `project_load` (modifies the project): Load a project file, replacing the current one (user only; refused for an AI agent). Args: path.
- `set_ai_data_access` (modifies the project): AI data access level. Args: level = 'values' or 'summaries'. Only the user (not the AI) can change it.
- `well_create` (modifies the project): Create or update a well. Args: well; header {uwi, field, operator, country, rig, comment}; datums: reference (DF|KB|RKB|RT|GL|MSL), sea_datum (MSL|LAT), kb_elev (elevation of the reference above the sea datum, m; the DFE for DF), gl_elev (m), water_depth (m), offshore (bool), water_table (m); location: epsg plus easting/northing (CRS units), or lat/lon (CRS datum, degrees), or wgs84_lat/wgs84_lon; the other representations and the grid convergence are computed; north {kind: true|grid|magnetic, declination}. Grid convergence is taken from the location unless given in north.convergence.
- `crs_search`: Search the EPSG coordinate reference systems. Args: query (code or words of the name, e.g. 'UTM 39N', 'ED50', '2318'), limit (default 30).
- `crs_convert`: Convert a point. Args: epsg and one of: easting/northing, lat/lon (CRS datum), wgs84_lat/wgs84_lon. Returns every representation and the grid convergence.
- `change_depth_reference` (modifies the project): Change a well's depth reference (e.g. from the drilling rig's RKB to a new DFE). Every MD (curves, survey, tops, calibration points) is shifted by the elevation difference; pressures are kept, so equivalent mud weights follow the new reference. Args: well, reference (DF|KB|RKB|RT|GL|MSL), elevation (m above the sea datum).
- `import_las` (modifies the project): Import a LAS 2.0 file into a well. Args: well, path. Units and mnemonic aliases are resolved to families. Array curves NAME[1..n] (borehole images: amplitude, travel time) become image logs; a travel-time image with VMUD and RTRN parameters also gives a RADIUS image.
- `image_list`: Borehole images of a well: name, kind, unit, depth range, azimuthal bins, display range. Args: well.
- `image_delete` (modifies the project): Delete a borehole image. Args: well, name.
- `image_values`: Image values at one depth (every azimuthal bin). Args: well, name, md, depth_unit (m or ft, default m).
- `pick_add` (modifies the project): Pick a feature on a borehole image. Args: well, kind (natural_fracture, induced_fracture, breakout), image, depth_unit (m or ft, default m). natural_fracture: points [[azimuth, md], ...] (3 or more, a sinusoid is fitted) or md + dip + dip_azimuth, class (open, healed, partially open, fault), dia_in (hole diameter; default the bit size). induced_fracture: top, base, azimuth (of one trace; the pair is at +180). breakout: top, base, azimuth (centre), width (deg). Dip and dip azimuth are true, corrected for the well inclination and azimuth.
- `auto_pick` (modifies the project): Find breakouts, drilling-induced tensile fractures and natural-fracture sinusoids on a borehole image automatically. Found picks are unreviewed (auto) until accepted with pick_review or edited; unreviewed picks of the interval are replaced. Args: well, image, top, base, depth_unit (m or ft), kinds [breakout, induced_fracture, natural_fracture] (default all), threshold (robust standard deviations, default 1.5), settings {min_length (m), dark (features darker than the background)}.
- `pick_review` (modifies the project): Accept or reject unreviewed automatic picks. Args: well, action (accept or reject), index (one pick; default all unreviewed).
- `pick_update` (modifies the project): Change a pick. Args: well, index, and any of md, top, base, azimuth, width, dip, dip_azimuth, class, depth_unit. Changing dip or dip azimuth redraws the sinusoid; changing md keeps the plane.
- `pick_delete` (modifies the project): Delete a pick. Args: well, index.
- `picks_list`: Picks of a well with depth (MD, TVD), dip, dip azimuth, strike, azimuth, width. Args: well, kind (optional), depth_unit.
- `picks_stats`: Rose-diagram and histogram counts of the picks: natural-fracture strike, dip azimuth and dip; breakout azimuth and width; induced-fracture azimuth; mean directions and the SHmax azimuth they indicate. Args: well, bin (deg, default 10), top, base (optional MD interval), depth_unit.
- `export_picks`: Write the picks to CSV. Args: well, path, kind (optional), depth_unit (m or ft, default m).
- `export_rose`: Write the rose-diagram and histogram counts to CSV (path ending .csv) or the diagrams as an SVG page (path ending .svg). Args: well, path, bin (deg, default 10).
- `import_csv` (modifies the project): Import a CSV (first column MD; units in brackets in the header). Args: well, path, depth_unit (m or ft; used when the MD header has no unit; default m).
- `set_survey` (modifies the project): Deviation survey. Args: well, stations [[md, inc, azi], ...] in m and degrees, or path to a CSV with md,inc,azi (MD unit from a header such as 'MD (ft)', else depth_unit: m or ft, default m).
- `set_tops` (modifies the project): Formation tops. Args: well, tops [{name, md}].
- `add_points` (modifies the project): Calibration points. Args: well, points [{kind: LOT|XLOT|FIT|MINIFRAC|MDT|RFT|DST|KICK|LOSS|MW, md, value, unit}] where unit is a pressure (psi, MPa...) or a mud weight (ppg, sg...), converted with the TVD at that MD.
- `delete_points` (modifies the project): Remove calibration points. Args: well, indices [i, ...] (0-based, as listed by well_info), or all: true.
- `well_info`: Everything about a well except curve samples: header, datums, location, north reference, survey, tops, calibration points (with pressure and EMW), curves. Args: well.
- `gr_cutoff_set` (modifies the project): Gamma ray cutoff (baseline) of a zone: rock below it is the zone's sand-side rock type, rock above it the shale-side rock type. Args: well, zone (formation name; "" = above the first top), value (gAPI; null to use the well default).
- `lithologies`: Lithologies a rock type can be shown as in the rock-type track (pattern and colour), and the lithology of each rock type of the well (set, or guessed from its name). Args: well (optional).
- `rock_lithology_set` (modifies the project): Set the lithology shown for a rock type (pattern and colour in the rock-type track). Args: well, rock_type, zone (optional: the zone's own definition), lithology (a key from `lithologies`, or 'auto' to guess it from the name).
- `breakout_limit_set` (modifies the project): Collapse limit of the wellbore stability step: the breakout width allowed per lobe. Args: well, mode ('none': no breakout, the limit is the onset of shear failure at the wall; 'by_inclination': vertical_deg and horizontal_deg, the widths allowed in a vertical and a horizontal well, linear in inclination between them). Returned in the model as BO_ALLOWED (deg) at every sample.
- `zone_colors`: Display colours of the formations (zones), as #RRGGBB. Formations not listed are coloured automatically. No arguments.
- `zone_color_set` (modifies the project): Set the display colour of a formation (zone) in every well and plot. Args: zone (formation name), color ('#RRGGBB', or 'auto' to return to the automatic colour).
- `well_rename` (modifies the project): Rename a well (its model, results and layouts follow). Args: well, new_name.
- `well_delete` (modifies the project): Delete a well with its model and results. Args: well.
- `list_curves`: Curves of a well with family, unit, depth range and statistics. Args: well.
- `curve_values`: Sample values of a curve (blocked when AI data access is 'summaries'). Args: well, curve, top, base, step, unit.
- `set_curve` (modifies the project): Change a curve's family or display unit (data untouched). Args: well, curve, family, display_unit.
- `fit_trend`: Fit a trend to a curve. Args: well, curve, kind (linear|polynomial|exponential|power|power_offset|logarithmic), top, base (MD), axis (md|tvd), x0, order, lock {index: value}, unit (unit of the fitted values and locked values). Returns the trend object with equation and R2.
- `build_composite` (modifies the project): Build a composite curve from intervals. Args: well, spec {name, family, unit, pieces [{top, base, source: {curve: name}|{trend: {...}}|{constant: v}|'empty'}], blend, gap: 'empty'|'interpolate'|{trend: {...}}}, axis (md|tvd).
- `curve_from_pivots` (modifies the project): Create (or replace) a curve from pivot points (TVD, value), joined by straight lines; this is what the drawing tool of the log plot makes. Args: well, name, unit, family (optional), points [[tvd, value], ...], step (m, default 1), log (true: straight in log10 of the value, for a logarithmic track).
- `stress_path_list`: Stress path: the pore pressure changes (depletion < 0 < injection) of a well and the stress path coefficients of the rock types. Args: well. Curves made by mem_run: PP_SP, SHMIN_SP, SHMAX_SP (ESR stresses changed by A x dPp), SP_COEF, DPP. Log-derived stresses follow whichever Pp the stress step is given (set_input stress.PP result PP_SP).
- `stress_path_set` (modifies the project): Stress path: add a pore pressure change, or change one (give index). Args: well, index (optional), name, delta (negative: depletion, positive: injection), unit (psi default, MPa, bar...), top, base (MD; omit for open-ended), depth_unit (m default, ft), rock_type (library rock type; omit: every rock type), zone (zone of the zonation, "" = above the first top; omit: any zone), on (default true). The window shows the changes as a table: zone, then the rock types of that zone.
- `stress_path_delete` (modifies the project): Stress path: delete a pore pressure change. Args: well, index.
- `stress_path_coef` (modifies the project): Stress path coefficient A = dS/dPp of a rock type (library or zone definition), for Shmin and SHmax; omit a value (or null) for the poroelastic alpha (1 - 2 nu) / (1 - nu) at each sample. Args: well, rock_type, zone (optional: the zone's own definition), shmin, shmax.
- `relax_set` (modifies the project): Stress relaxation step (viscoplastic stress relaxation; its own stresses and mud weight window, the standard model is not changed). method: creep (the creep law sets the differential stress; the standard stresses give regime, ratio and direction) or relative (the standard stresses are the unrelaxed state of the reference rock type; other rock types move toward Sv by the ratio of their creep stress to the reference's); base: used (the set of the Wellbore stability step), esr or poroelastic, any method with any base; reference: rock type of the method relative (null: the one with the largest creep stress). Loading: time_ma (million years) and strain_rate (1/s) of the well, or of one zone when `zone` is given (null: back to the well's value); friction (sliding friction of the frictional limit, 0: no limit). Drilled mud weight for the predicted breakout width: mud_weight with unit (ppg, sg, kg/m3 ...; null: the hole sections of the hydraulics) or mud_weight_curve (a curve of the well; null: the constant). Creep constants of a rock type, J(t) = B t^n: rock_type with creep_b (1/MPa, t in seconds) and creep_n, in the library or in the zone's own definition when `zone` is given; null: the default of the lithology; reset_creep: true restores the defaults of every rock type. The model is rerun. Args: well and any of the above.
- `relax_fit` (modifies the project): Stress relaxation: let the software find the creep constants B and n of each rock type that best reproduce the caliper. At each depth the caliper says enlarged (largest caliper minus bit size above threshold, default 0.5 in) or in gauge, and the model says breakout or none at the drilled mud weight; B and n are searched for the best agreement, counting enlarged and in-gauge samples equally. Only the creep stress of a pair enters, so of the pairs that agree equally well the one nearest to the lithology default is taken. A picked breakout also counts as failed. Needs the drilled mud weight (relax_set) and a caliper with a bit size or breakout picks. fit_mud_weight: true first finds, for a well whose mud weight is not known, the constant mud weight at which the present relaxed stresses best reproduce the observations, and stores it (fit_constants: false stops there). apply: true (default) stores the constants in the rock types and reruns the model; false only reports. Args: well, threshold, unit (in, mm, m; default in), rock_type (one rock type; default all), apply.
- `relax_summary`: Result of the stress relaxation step, zone by zone and for each rock type in it: creep constants, differential stress of the creep law and of the standard model, relaxed Shmin, SHmax and collapse (equivalent mud weight) beside the standard ones, predicted breakout width at the drilled mud weight (relaxed and standard stresses), observed breakout width and caliper enlargement, and the LOT/XLOT points against the relaxed Shmin. Args: well, emw_unit (default ppg).
- `help`: Technical reference: software description, theory of each module, equations and sources (author–date citations with full references). Consult before explaining results or modifying a model. Args: topic (id) for one topic, search (words) to find topics, all: true for the whole file; no arguments lists the topics.
- `list_equations`: Built-in rock property correlations with their sources. No arguments.
- `mem_configure` (modifies the project): Set model options; keys given are merged into the well's configuration. Args: well, config {...}. See README for all keys.
- `inputs_list`: The inputs each step computes from and where each comes from now. Keys: pore_pressure.SV; stress.PP, stress.SV; stability.PP, SV, SHMIN, SHMAX, UCS, FANG, TSTR, PR, BIOT. For each: the default model curve, the alternative model curves offered and the current selection. Args: well.
- `set_input` (modifies the project): Choose where a step takes an input from. Args: well, key (see inputs_list), from: model | result | curve | constant; result: name (a model curve, e.g. PP_PRED, SHMIN_ESR, SHMAX_ESR, PN); curve: name (a well curve, any pressure, mud-weight or gradient unit); constant: value, unit (e.g. ppg, psi/ft, psi, MPa, deg). The choice applies to that step only. Run mem_run afterwards.
- `composite_list`: Composite (spliced) logs of a well: name, family, runs in priority order, gap rule, blend, whether the model uses it. Args: well.
- `composite_create` (modifies the project): Create a composite (spliced) log: a new well curve built from runs (logs) of one family in priority order; at each depth the first run with data there is used, runs lower in the list fill where those above have none. The originals are not changed. Args: well, family (e.g. gamma_ray, bulk_density, compressional_slowness), name (default <MNEMONIC>_COMP), curves (list of logs in priority order; default: every log of the family, shallowest first, each over its whole logged interval). The first composite of a model family (density, sonic, shear sonic, gamma ray, deep resistivity) is used by the model.
- `composite_edit` (modifies the project): Edit a composite log. Args: well, name; any of: rename (new name), runs [{curve, top, base (MD; omit for the whole logged interval), shift (depth shift added to the run's depths), offset (value shift in the curve's stored unit), on (bool)}] in priority order (replaces all runs), depth_unit (m or ft, default m), gap ('empty' or 'interpolate'), blend (taper length across each splice point, in depth_unit; 0 = hard splice), model (bool: the model uses this composite as the log of its family).
- `composite_add_interval` (modifies the project): Put an interval of a log at the top of a composite's priority list (used there before any other run). Args: well, curve, top, base (MD), depth_unit (m or ft, default m), name (composite; default the model composite of the curve's family, created when missing).
- `composite_delete` (modifies the project): Delete a composite log and its curve. Args: well, name.
- `set_curve_source` (modifies the project): Choose where a model curve comes from, for the whole well or one zone: the model, an imported curve, a constant, another method of the same step, or a weighted blend. Args: well, target (RHOB, SV, PP, YME, PR, BIOT, UCS, FANG, TSTR, SHMIN, SHMAX), zone (formation top name; omit for the whole well), source: {source: model} | {source: curve, name} | {source: constant, value, unit} | {source: method, method: {...}} | {source: blend, parts: [[source, weight], ...]}.
- `mem_get_config`: Current model configuration. Args: well.
- `mem_run` (modifies the project): Run the 1D model to the mud weight window. Args: well. Returns the summary, calibration misfits and provenance.
- `results_list`: Model results of a well grouped by type (composite logs, porosity, pore pressure, stress, equivalent mud weight, elastic, rock strength, wellbore stability, ...). Args: well.
- `mem_summary`: Summary of a computed model at chosen depths. Args: well, depths [md...] (optional), emw_unit.
- `kirsch_stresses`: Stresses around the hole: hoop, radial, axial and shears. Args: sv, shmax, shmin, pp, pw (with 'unit', default MPa), shmax_azimuth, well_azimuth, well_inclination, poisson, thetas [deg from low side] or theta_step, r_over_a (default 1), tensor (optional general far field: {s1,s2,s3,alpha,beta,gamma}).
- `stability_point`: Collapse, breakdown and least principal stress for one well orientation. Args as kirsch_stresses without pw, plus ucs, friction, tensile, biot, criterion, allowed_breakout_deg, tvd and emw_unit for mud weights.
- `hemisphere`: Lower-hemisphere plot of collapse or breakdown mud weight. Args: either well + md (taken from the model) or explicit stresses as stability_point; quantity (collapse|breakdown), path (SVG file), emw_unit, azi_step, inc_step.
- `stretch_to_target` (modifies the project): Stretch a computed post-well model to a planned well and recompute stability on its trajectory. Args: offset (well with a model), target {name, datums{...}, north, survey [{md,inc,azi}], tops [[name, depth]], tops_are_tvd, top_md, base_md, step, water_density, mode: effective_ratio|gradient}.
- `set_well_role` (modifies the project): Mark a well as an offset well (drilled, with a post-well model) or a planned (target) well. Args: well, role (offset|planned).
- `transfer_model` (modifies the project): Transfer the post-well model of an offset well to a planned well using the planned well's own datums, survey and prognosed formation tops: stretch/squeeze between the mudline and the tops common to both wells, rebuild Sv, carry Pp and stresses (mode effective_ratio or gradient), recompute stability on the planned trajectory. Args: target (planned well), offset (well with a model), mode, step, base_md.
- `set_casing_program` (modifies the project): Well schematic: casing strings and liners, and the drilling riser. Args: well, casings [{name, kind (conductor|surface|intermediate|production|liner|tieback), od_in, id_in, top_md (0 for casing, hanger depth for a liner), shoe_md, weight_ppf, grade}], riser_id_in (offshore).
- `set_hole_section` (modifies the project): Add or change a hole section (matched by name); keys given are merged. Args: well, section {name, top_md, td_md, bit {size_in, kind, model, nozzles_32 [..], tfa_in2, cd}, string [{name, kind, length_m, od_in, id_in, dp_psi, q_ref_gpm}] from the bit upwards (the last component reaches surface), mud {kind WBM|OBM|SBM, density_ppg, model api_power_law|bingham, pv_cp, yp, fann [θ600, θ300, θ200, θ100, θ6, θ3], gel_10s, gel_10m, temp_ref_c, compressibility_per_mpa, expansion_per_c}, flow_gpm, rop_m_h, rpm, sbp_psi, surface_loss_psi, cuttings_sg, transport_ratio, washout_pct, use_caliper}.
- `set_schematic` (modifies the project): Replace the whole well schematic and hydraulics input (casings, riser_id_in, sections, surface_temp_c, seabed_temp_c, geothermal_c_per_km, step_m) in one call. Args: well, schematic {...}.
- `delete_hole_section` (modifies the project): Remove a hole section. Args: well, name.
- `set_thermal` (modifies the project): Temperature model and depth step of the hydraulics. Args: well, surface_temp_c, seabed_temp_c, geothermal_c_per_km, step_m.
- `hydraulics_run` (modifies the project): Compute circulating and static pressures for every hole section: ECD at the bit while drilling, annular ECD with the bit at section TD, ESD, standpipe pressure and its breakdown, bit hydraulics, annular flow regimes, ECD at the previous shoe. Args: well, emw_unit.
- `petro_configure` (modifies the project): Petrophysical model settings of a well (lithology, crossplot and input settings), for the whole well or for one zone; keys given are merged and the model is rerun. Properties of the rock types are set with petro_rock_set. Args: well, zone (optional; config null removes the zone's overrides, a key set to null removes that override), config {top, base (MD m; well only), inputs {GR, RHOB, NPHI, DT, RT, PEF: curve} (well only), vsh_from (gamma_ray, neutron_density, minimum), gr_clean, gr_shale (gAPI; null: well percentiles), minerals [{name, rho g/cc, nphi v/v, dt us/ft, pe, nphi_curve [[porosity, apparent NPHI], ...]}], crossplot [mineral names], matrix (constants: RHOMA and DTMA of the rock type; crossplot: the apparent matrix of the neutron-density crossplot), rho_fluid, dt_fluid, nphi_fluid, wet_shale [N, D] (null: automatic), dry_shale, wet_clay, dry_clay [N, D], neutron_chart (a chart of the project, see neutron_chart_set; null: the minerals' own tables)}.
- `neutron_chart_set` (modifies the project): Add or replace a neutron tool chart of the project: the response of water-filled minerals for one service company's tool, digitised by the user from that company's chart book. Args: name, provider, tool, source (chart book and page), endpoints {mineral: [RHOB g/cc, DT us/ft, PEF b/e]} (optional, the provider's mineral end-points), and curves {mineral: [[porosity, apparent NPHI], ...]} (v/v, limestone units) or path (CSV: mineral, porosity, nphi; fractions or percent).
- `neutron_chart_list`: Neutron tool charts of the project. No arguments.
- `neutron_chart_delete` (modifies the project): Delete a neutron tool chart. Args: name.
- `petro_rock_set` (modifies the project): Petrophysical properties of a rock type, for every zone using it or for one zone only. Args: well, rock (rock type name), zone (optional: this zone only), eq {VSH, PHID, PHIS, PHIT, PHIE, SW, SWIRR, PERM: equation id; PHIT also density, sonic, nd_crossplot or shale_triangle; null resets}, constants {name: value; null resets to the default}. Constants: RHOMA, DTMA (default by lithology), RHOF, DTF, CP, PHISH, RW, RSH (absent: median RT of the zone's shale), A, M, N (sandstones 0.62, 2.15, 2; others 1, 2, 2), SWIRR_K, BUCKLES, VSHCUT, PHICUT, SWCUT, KCUT, and the equations' own constants.
- `petro_equations`: The petrophysical equation library: built-in and user equations with their expressions, outputs and constants. No arguments.
- `petro_equation_set` (modifies the project): Add or change a petrophysical equation of the project. Args: id, output (VSH, PHID, PHIS, PHIT, PHIE, SW, SWIRR, PERM), name, expr, reference, constants {name: default} for constants of its own. Variables: GR, RHOB (g/cc), NPHI, DT (us/ft), RT, PEF, IGR, VSH, VSH_GR, VSH_ND, PHID, PHIS, PHIND, PHIT, PHIE, PHIE_ND, PHIT_ND, RHOMAA, SWIRR, RHOMA, DTMA and the constants. A built-in id is replaced for this project.
- `petro_equation_delete` (modifies the project): Delete a user petrophysical equation (a replaced built-in returns to its library form). Args: id.
- `petro_get_config`: Petrophysical model settings of a well, and the input curves used. Args: well.
- `petro_run` (modifies the project): Run the petrophysical model of a well (shale volume, lithology from the neutron-density crossplot, porosities, water saturations by every method, permeabilities, net reservoir and pay). Args: well.
- `petro_summary`: Averages of the petrophysical results and net reservoir and pay thickness, over the interval and zone by zone. Args: well, top, base (MD m; default the model interval).
- `petro_crossplot`: Data of a lithology crossplot: mineral lines with porosity ticks, shale and clay points, and the samples. Args: well, kind (neutron_density: NPHI vs RHOB; nd_porosity: NPHI vs density porosity, limestone matrix; shale_triangle: matrix-corrected neutron vs density porosity with matrix, water, wet and dry shale and clay; mn: M vs N), samples from: top and base (MD m), zone, or section (hole section name); default the whole well. Lines and points use the settings of the zone when one is given. max_points (default 3000).
- `petrophysics` (modifies the project): Shale volume, porosity and water saturation curves. Args: well, vsh_method, gr_clean, gr_shale, matrix_density (g/cc), fluid_density (g/cc), rw, a, m, n, phi_shale.
- `export`: Write results. Args: well, kind (csv|las|svg|json), path, emw_unit (svg), depth (tvd|md).
- `scenario_list`: Scenarios of the project: each is a model of one well (settings and results). Only the active scenario can be modelled. No arguments.
- `scenario_create` (modifies the project): Create a scenario for a well. Args: well, name (default: the well name), activate (bool).
- `scenario_activate` (modifies the project): Make a scenario the active one: modelling commands then act on it and on nothing else. Args: scenario.
- `scenario_deactivate` (modifies the project): Deactivate the active scenario (data commands still work). No arguments.
- `scenario_rename` (modifies the project): Rename a scenario. Args: scenario, new_name.
- `scenario_duplicate` (modifies the project): Copy a scenario with its model and results. Args: scenario, new_name (optional).
- `scenario_delete` (modifies the project): Delete a scenario with its results; the well is untouched. Args: scenario.
- `scenario_lock` (modifies the project): Lock (read-only) or unlock a scenario. Args: scenario, locked (bool, default true).
- `scenario_mimic` (modifies the project): Give a scenario the whole model of another (zone assignments, rock types, equations, parameters, every step's settings) and run it on its own well's logs. Args: from (scenario to mimic), scenario (default: the active one). The scenario becomes active.
- `transfer_zones`: Zone match table for a model transfer: every zone of the target scenario's well with the offset zone it is tied to (same name by default). Args: from (offset scenario), scenario (target).
- `scenario_transfer` (modifies the project): Transfer the model of one scenario to another whose well has a trajectory and expected tops: logs are stretched or squeezed between control points (top and base of each matched zone) and collapse and fracture gradient are recomputed on the target trajectory (stress tensor rotated to its inclination and azimuth). Args: from, scenario (target; becomes active); zones [{zone, source_zone}] (source_zone null: not a control point; default: same names); what ('model': logs with the full model, default; 'logs': logs only); logs [names] (default all); mapping ('tvd': TVD thickness between control points, default; 'md'; a zone crossed near horizontal is always placed by MD); mode (effective_ratio: overburden, pore pressure and stresses recomputed at the target depths, default; gradient: carried as gradients); step (m); base_md.
- `marker_list`: The marker set: formations of the project in stratigraphic order, with colour, zone defaults (rock type below and above the gamma ray cutoff, cutoff) and the depth in each well. No arguments.
- `marker_set` (modifies the project): Add a marker or set its zone defaults. Args: marker; any of rock_below, rock_above (rock type names; '' clears), gr_cutoff (gAPI; null clears), index (position in the stratigraphic order, 0 = shallowest).
- `marker_rename` (modifies the project): Rename a formation once for every well, model and plot. Args: marker, new_name.
- `marker_delete` (modifies the project): Delete a marker no well has a depth for. Args: marker.
- `marker_depth_set` (modifies the project): Depth of a marker in a well. Args: well, marker, md (m; null: absent in this well).
- `zone_rock_set` (modifies the project): Select the rock type of a zone below and above its gamma ray cutoff in the active scenario. Args: well, zone ('' above the first top); rock_below, rock_above (a rock type name; '' returns to the marker set default).
- `rock_type_list`: Rock types of the library with the zones of the well using each. Args: well (default: the active scenario's).
- `rock_type_create` (modifies the project): Create a rock type as a copy of another, then edit it. Args: well, rock_type (new name), copy_of (default: the low-GR default).
- `rock_type_rename` (modifies the project): Rename a rock type everywhere it is used. Args: well, rock_type, new_name.
- `rock_type_delete` (modifies the project): Delete a rock type no zone uses (also from the Tecton library). Args: well, rock_type.
- `history`: The change history with who made each change. No arguments.
- `undo` (modifies the project): Undo the last change. No arguments.
