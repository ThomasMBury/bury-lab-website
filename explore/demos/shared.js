// Shared teaching features for the interactive demos: guided experiments,
// a plain-language status line, folded-away advanced settings, and playback.
// Load before the demo's own script, then call setupDemo() after it.

if (window.self !== window.top) document.body.classList.add('embedded');

// Remember what was last drawn (for playback), and turn off drag-to-zoom so
// that the plots do not trap scrolling on touch screens
const drawn = {};
let rawReact = null;
if (window.Plotly) {
  rawReact = Plotly.react;
  Plotly.react = (div, traces, layout, config) => {
    layout = { ...layout, dragmode: false,
      xaxis: { ...layout.xaxis, fixedrange: true }, yaxis: { ...layout.yaxis, fixedrange: true } };
    config = { ...config, displayModeBar: false };
    drawn[div] = { traces, layout, config };
    return rawReact(div, traces, layout, config);
  };
}

// Index where the first run of `length` consecutive samples passing `test`
// begins, at or after `from`, or -1
function firstRun(n, test, length, from = 0) {
  let run = 0;
  for (let i = from; i < n; i++) {
    run = test(i) ? run + 1 : 0;
    if (run === length) return i - length + 1;
  }
  return -1;
}

// Describe the trend in an early warning signal from its Kendall tau
const trendWord = k => !Number.isFinite(k) ? 'could not be measured'
  : k > 0.3 ? '<b>increased</b>' : k < -0.3 ? '<b>decreased</b>' : 'showed <b>no clear trend</b>';
// `early` is true if the system jumped before the bifurcation
const trends = (ews, early) => early
  ? 'The transition occurred <b>before the bifurcation</b>, so the early warning signals include the transition itself.'
  : `Before the bifurcation, variance ${trendWord(ews.ktau_var)} and lag-1 autocorrelation ${trendWord(ews.ktau_ac1)}.`;

// options:
//   presets:   [{ label, set: { sliderId: value }, note, seed }], the first is the default
//   primary:   ids of the sliders to show; the rest go under "More settings"
//   update:    recompute and redraw
//   status:    () => html describing the current behaviour
//   reading:   html on how to read the plots
//   signals:   () => whether the warning signal plots mean anything right now
//   play:      true to add a button that replays the simulation through time
function setupDemo(options) {
  const $ = id => document.getElementById(id);
  const make = (tag, props = {}, parent) => {
    const e = Object.assign(document.createElement(tag), props);
    if (parent) parent.append(e);
    return e;
  };
  const controls = $('controls'), layout = $('layout');
  const sliders = [...controls.querySelectorAll('input[type="range"]')];
  const defaults = Object.fromEntries(sliders.map(s => [s.id, $(s.id + 'Val').value]));

  // --- controls: a few main sliders, the rest folded away
  const main = make('div', { className: 'grid' });
  const actions = make('div', { id: 'actions' });
  const details = make('details', { id: 'advanced' });
  make('summary', { textContent: 'More settings' }, details);
  const extra = make('div', { className: 'grid' }, details);
  options.primary.forEach(id => main.append($(id).closest('.control')));
  const reseed = $('reseed');
  if (options.play) make('button', { id: 'play', textContent: '▶ Play', onclick: play }, actions);
  if (reseed) actions.append(reseed);
  extra.append(...controls.children);
  // drop headings left with nothing beneath them
  extra.querySelectorAll('h4').forEach(h => {
    if (!h.nextElementSibling || h.nextElementSibling.matches('h4, #info')) h.remove();
  });
  controls.append(main);
  if (actions.children.length) controls.append(actions);
  controls.append(details);

  // --- guided experiments
  const guide = make('div', { id: 'guide' });
  layout.before(guide);
  const bar = make('div', { id: 'presets' }, guide);
  make('strong', { textContent: 'Examples:' }, bar);
  const note = make('p', { id: 'note' }, guide);
  const buttons = options.presets.map(p => make('button', { textContent: p.label, onclick: () => choose(p) }, bar));

  const status = make('div', { id: 'status' });
  status.setAttribute('aria-live', 'polite');
  controls.after(status);
  if (options.reading) make('p', { id: 'reading', innerHTML: options.reading }, layout);

  function highlight(preset) {
    buttons.forEach((b, i) => {
      b.classList.toggle('active', options.presets[i] === preset);
      b.setAttribute('aria-pressed', options.presets[i] === preset);
    });
    note.innerHTML = preset ? preset.note : 'Custom parameters. Select an example to restore its settings.';
  }

  function choose(preset) {
    const values = { ...defaults, ...preset.set };
    for (const s of sliders) {
      const box = $(s.id + 'Val');
      if (s.id === 'tEws') { s.max = values.tMax; box.max = values.tMax; }
      s.value = values[s.id];
      box.value = values[s.id];
      if (typeof P !== 'undefined') P[s.id] = parseFloat(values[s.id]);
    }
    if ($('trackFold')) $('trackFold').checked = true;
    if (typeof seed !== 'undefined') seed = preset.seed ?? 1;
    options.update();
    highlight(preset);
  }

  // Changing a slider or number by hand leaves the guided experiment
  controls.addEventListener('input', () => highlight(null));

  // --- playback: redraw the last figures up to a moving time
  let frame = null;
  function stop() {
    if (frame === null) return;
    cancelAnimationFrame(frame);
    frame = null;
    $('play').textContent = '▶ Play';
  }
  function play() {
    if (frame !== null) {
      stop();
      for (const div in drawn) rawReact(div, drawn[div].traces, drawn[div].layout, drawn[div].config);
      return;
    }
    const seconds = 8, tMax = P.tMax;
    // hold the vertical axes still while the data appears
    const held = {};
    for (const div in drawn) {
      const l = drawn[div].layout;
      held[div] = { ...l, yaxis: { ...l.yaxis, autorange: false, range: [...$(div)._fullLayout.yaxis.range] } };
    }
    $('play').textContent = '■ Stop';
    let start = null, last = 0;
    const step = now => {
      start ??= now;
      const f = Math.min((now - start) / 1000 / seconds, 1);
      if (f === 1) { play(); return; }
      if (now - last > 50) {
        last = now;
        for (const div in drawn) {
          const { traces, config } = drawn[div];
          const cut = (tr, n) => ({ ...tr, x: tr.x.slice(0, n), y: tr.y.slice(0, n) });
          let shown;
          if (div === 'pBif') {
            // the simulation is the first trace; show where the system is now
            const sim = cut(traces[0], Math.max(1, Math.ceil(f * traces[0].x.length)));
            const dot = { x: sim.x.slice(-1), y: sim.y.slice(-1), mode: 'markers', showlegend: false,
              marker: { color: '#ffb81c', size: 14, line: { color: '#222', width: 1.5 } } };
            shown = [sim, ...traces.slice(1), dot];
          } else {
            shown = traces.map(tr => {
              const n = tr.x.findIndex(t => t > f * tMax);
              return n < 0 ? tr : cut(tr, n);
            });
          }
          rawReact(div, shown, held[div], config);
        }
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }

  window.onDemoUpdate = () => {
    stop();
    status.innerHTML = options.status();
    if (!options.signals) return;
    for (const id of ['pVar', 'pAc']) {
      const wasHidden = $(id).hidden;
      $(id).hidden = !options.signals();
      if (wasHidden && !$(id).hidden) Plotly.Plots.resize($(id));
    }
  };
  choose(options.presets[0]);
}
