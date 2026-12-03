(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- 11-step workflow rail ---------- */
  const STEPS = [
    ["Well & data", "step01", "Start with the well itself: header and datums, location and coordinate system, survey, formation tops, calibration points and logs.", ["Reference datum, ground level or water depth", "EPSG coordinate systems and grid convergence", "LOT, XLOT, FIT, MDT/RFT, kicks and losses"]],
    ["Log preparation", "step02", "Build continuous composite logs from several runs and choose the depth grid the model is computed on.", ["Splice runs into composites", "Fill gaps from trends or synthetic curves", "Choose the model depth step"]],
    ["Zonation & lithology", "step03", "Turn formation tops into zones and assign a rock type to every sample with a gamma-ray baseline per zone.", ["Zone table from the tops", "GR baseline rock typing per zone", "Shared rock-type library"]],
    ["Overburden", "step04", "Integrate the density log for the vertical stress, with a mudline or trend extrapolation over the unlogged section.", ["Density extrapolation to surface", "Onshore and offshore datums", "Overburden gradient in any unit"]],
    ["Pore pressure", "step05", "Fit normal compaction trends in the shales and calibrate the pore pressure to formation tests, with pivots you drag on screen.", ["Eaton and other methods", "Editable trends and pivot points", "Override by measured pressures in depleted sands"]],
    ["Rock properties", "step06", "Convert dynamic elastic properties to static ones and derive strength from an editable equation library, rock type by rock type.", ["Young's modulus, Poisson's ratio, Biot", "UCS, friction angle and tensile strength", "Your own equations alongside the built-in ones"]],
    ["Horizontal stresses", "step07", "Compute the minimum and maximum horizontal stresses and calibrate them to leak-off and extended leak-off tests.", ["Effective stress ratio or poroelastic", "LOT/XLOT calibration", "Stress path for depletion and injection"]],
    ["Wellbore stability", "step08", "Collapse and breakdown mud weights along the well with the failure criterion and allowed breakout width you choose.", ["Mohr-Coulomb, Drucker-Prager and more", "Allowed breakout width", "Safe mud weight window"]],
    ["Stress relaxation", "step11", "Experimental: viscoplastic relaxation of the near-wellbore stresses with creep constants fitted to the caliper.", ["Creep law J = B·tⁿ", "Constants fitted per rock type", "Time-dependent mud weight limits"]],
    ["Model transfer", "step09", "Carry the calibrated model to a planned well along its trajectory, zone by zone.", ["Transfer to a new scenario or well", "Stretch to formation targets", "Keep the source model untouched"]],
    ["Hydraulics & ECD", "step10", "Casing program, hole sections, drill string and mud rheology give the equivalent circulating density against the window.", ["ECD, ESD and standpipe pressure", "Casing and hole sections", "Rheology models"]],
  ];
  const rail = $("#rail"), stxt = $("#stepTxt"), simg = $("#stepImg"), sbar = $("#stepBar");
  const showStep = i => {
    const [t, f, d, li] = STEPS[i];
    $$("#rail button").forEach((b, k) => b.classList.toggle("on", k === i));
    stxt.innerHTML = `<span class="eyebrow">Step ${i + 1} of 11</span><h3>${t}</h3><p>${d}</p><ul>${li.map(x => `<li>${x}</li>`).join("")}</ul>`;
    simg.src = `img/${f}.webp`; simg.alt = `1D GM model, ${t}`; simg.dataset.cap = `1D GM model · ${t}`; sbar.textContent = `1D GM model · ${t}`;
  };
  STEPS.forEach(([t], i) => { const b = document.createElement("button"); b.innerHTML = `<b>${i + 1}</b><span>${t}</span>`; b.onclick = () => { showStep(i); stop(); }; rail.appendChild(b); });
  showStep(0);
  let si = 0, timer = setInterval(() => { si = (si + 1) % STEPS.length; showStep(si); }, 4500);
  const stop = () => { clearInterval(timer); timer = null; };

  /* ---------- product tour ---------- */
  const TOUR = [
    ["Overview", "overview", "Everything that matters, on one page.", "Total depth, maximum inclination, highest pore pressure, the narrowest mud weight window and the calibration misfit, next to the mud weight window, the well path and a zone-by-zone table of limits.", ["Key results as cards", "Mud weight window with formation markers", "Calibration table: measured against modelled", "Model provenance: every method and equation used"]],
    ["Logs", "logs", "A log viewer built for geomechanics.", "Tracks for every curve, results and the mud weight window side by side. Edit trends and curves directly on the plot, drag track widths and move curves between tracks.", ["MD or TVD, feet or metres", "Draw curves and trend lines", "Zoom box, pan and full-interval views", "Export the view as PNG, SVG or PDF"]],
    ["Petrophysics", "petro", "Deterministic petrophysics in seven steps.", "Inputs, shale volume, lithology from crossplots, porosity, water saturation, permeability and cut-offs, with an equation library you can extend.", ["Neutron-density lithology crossplots", "Archie, Indonesian and other saturation equations", "Per-zone and per-rock-type parameters", "Results feed the geomechanical model"]],
    ["1D GM model", "gm", "The mechanical earth model, step by step.", "The GM view shows every input and result of the 1D MEM in one plot, from zonation to stresses, while each tool in the ribbon opens its own window.", ["Composite logs and depth grid", "Overburden and pore pressure", "Rock properties and horizontal stresses", "Re-runs automatically after every change"]],
    ["Wellbore stability", "stability", "See where and why the wall fails.", "Pick a depth and a mud weight and see the stresses around the wall, where shear and tensile failure start, and how collapse and breakdown change with well orientation.", ["Wall failure map with SHmax direction", "Hoop, axial and radial stress profiles", "Collapse and breakdown for all orientations", "Onset of breakout or breakout width limit"]],
    ["Wellbore imaging", "images", "Borehole images, picked in minutes.", "Acoustic and resistivity images with automatic picking of breakouts, drilling-induced tensile fractures and natural fractures, then a review list to accept or reject each pick.", ["Auto-pick over any interval", "Manual picking of fractures and breakouts", "Rose diagrams and the SHmax they imply", "Export picks and rose diagrams"]],
    ["Well path", "path", "Trajectory in section, map and 3D.", "Vertical section, plan view and survey stations, with the formation tops along the path. Plan wells and transfer the model along them.", ["Section, map and 3D views", "Departure, inclination and dogleg", "Tops projected along the path"]],
    ["Data", "data", "Every curve, in one table.", "Inputs and model results with family, unit, interval and statistics, and a sparkline for each. Know at a glance what you have and where it came from.", ["Input and result curves", "Units and depth intervals", "Source of every curve"]],
    ["History", "history", "A complete audit trail.", "Every change is logged with its command, arguments and who made it: you or the AI agent. Undo any of them.", ["Change by change, with arguments", "Filter AI-agent changes", "One-click undo"]],
    ["AI link", "connect", "Connect your AI in one click.", "Tecton finds the AI apps installed on your computer, registers its MCP server with them, and runs a self-test. You decide what data the agent may read.", ["Claude, ChatGPT/Codex, Gemini, VS Code, Cursor, LM Studio", "Follow the open project or serve one file", "Data access: summaries only or sample values"]],
    ["Help", "help", "The theory, one key away.", "Press F1 for the help on what is on screen: methods, equations, the effect of each input, and the literature behind them.", ["Searchable topics", "Equations with references", "The same reference is available to AI agents"]],
  ];
  const tabs = $("#tourTabs"), panes = $("#tourPanes");
  TOUR.forEach(([name, f, h, p, li], i) => {
    const b = document.createElement("button"); b.textContent = name; b.onclick = () => showTour(i); tabs.appendChild(b);
    const d = document.createElement("div"); d.className = "tour-pane";
    d.innerHTML = `<div class="shot"><div class="bar"><i></i><i></i><i></i><span>Tecton Geomechanics · ${name}</span></div><img loading="lazy" src="img/${f}.webp" alt="${name}: ${h}" data-cap="${name}: ${h}"></div>
      <div class="txt"><span class="eyebrow">${name}</span><h3>${h}</h3><p>${p}</p><ul>${li.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
    panes.appendChild(d);
  });
  const showTour = i => { $$("#tourTabs button").forEach((b, k) => b.classList.toggle("on", k === i)); $$(".tour-pane").forEach((d, k) => d.classList.toggle("on", k === i)); };
  showTour(0);

  /* ---------- gallery ---------- */
  const G = TOUR.map(([n, f, h]) => [f, `${n}: ${h}`]).concat(STEPS.map(([t, f]) => [f, `1D GM model · ${t}`]));
  $("#gallery-grid").innerHTML = G.map(([f, c]) => `<figure><img loading="lazy" src="img/${f}.webp" alt="${c}" data-cap="${c}"><figcaption>${c}</figcaption></figure>`).join("");

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), lbi = $("#lb img"), lbp = $("#lb p");
  document.addEventListener("click", e => {
    const img = e.target.closest(".shot img, .gallery img");
    if (img) { lbi.src = img.src; lbi.alt = img.alt; lbp.textContent = img.dataset.cap || img.alt; lb.classList.add("on"); }
  });
  lb.onclick = () => lb.classList.remove("on");
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });

  /* ---------- how-to tabs and copy buttons ---------- */
  $$("#howTabs button").forEach(b => b.onclick = () => {
    $$("#howTabs button").forEach(x => x.classList.toggle("on", x === b));
    $$(".howto .pane").forEach(p => p.classList.toggle("on", p.id === b.dataset.p));
  });
  $$(".codebox .copy").forEach(b => b.onclick = async () => {
    try { await navigator.clipboard.writeText($("pre", b.parentElement).innerText); b.textContent = "Copied"; } catch { b.textContent = "Select and copy"; }
    setTimeout(() => b.textContent = "Copy", 1600);
  });

  /* ---------- browser download-protection walkthrough ---------- */
  $$("#brTabs button").forEach(b => b.onclick = () => {
    $$("#brTabs button").forEach(x => x.classList.toggle("on", x === b));
    $$("#browser-warning .pane").forEach(p => p.classList.toggle("on", p.dataset.b === b.dataset.b));
  });
  const em = $("#edgeMock"), eh = $("#edgeHint");
  const ego = (s, h, top) => { em.className = "edge " + s; eh.textContent = h; if (top) eh.style.top = top; };
  $("#edgeMore").onclick = () => ego("s1", "② Keep", "86px");
  $("#edgeKeep").onclick = () => ego("s2", "③ Show more", "190px");
  $("#edgeShow").onclick = () => ego("s3", "④ Keep anyway", "190px");
  $("#edgeKA").onclick = () => ego("s4", "");

  /* ---------- SmartScreen walkthrough ---------- */
  $("#ssMore").onclick = () => { $("#ss").classList.add("open"); $("#ssDet").classList.add("show"); };

  /* ---------- scroll reveal and chat animation ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
  const chat = $("#chat");
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.disconnect();
    const parts = $$(".typing", chat), tools = $$(".tool", chat);
    tools.forEach(t => t.style.display = "none");
    let d = 300;
    parts[0] && setTimeout(() => parts[0].classList.add("show"), d);
    d += 700; parts[1] && setTimeout(() => parts[1].classList.add("show"), d);
    tools.forEach((t, k) => setTimeout(() => t.style.display = "flex", d + 380 * (k + 1)));
    d += 380 * (tools.length + 1); parts[2] && setTimeout(() => parts[2].classList.add("show"), d);
  }), { threshold: .35 });
  cio.observe(chat);
})();
