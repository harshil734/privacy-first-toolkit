import { pages, password, records, resized } from './core.js';
import qr from './lib/qr.mjs';

const $ = (id) => document.getElementById(id);
const paths = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  star: 'M12 2l3.15 6.35 7.04 1.03-5.1 4.95 1.21 7L12 18l-6.3 3.33 1.21-7-5.1-4.95 7.04-1.03z',
  shield: 'M12 2l8 3v7q-1 7-8 10-7-3-8-10V5zM8.5 11.5l2.5 2.5 5-5',
  lock: 'M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5q-1 0-1-1v-9q0-1 1-1M7 10V7a5 5 0 1 1 10 0v3M12 14v3',
  github:
    'M9 22v-3.5c-3.8 1.2-4.4-1.6-4.4-1.6-.6-1.4-1.6-1.7-1.6-1.7M15.5 22v-3.6c0-1-.3-1.8-1-2.3 3.3-.4 6.5-1.6 6.5-7a5 5 0 0 0-1.3-3.4c.1-.7.6-2-.2-3.7-1.6-.2-3 .7-4.1 1.4a13 13 0 0 0-6.8 0C7.5 2.7 6 1.8 4.5 2c-.8 1.7-.3 3-.2 3.7A5 5 0 0 0 3 9.1c0 5.4 3.2 6.6 6.5 7-.6.5-.7 1.4-.5 2.4',
  moon: 'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
  close: 'M6 6l12 12M18 6 6 18',
  doc: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6',
  image:
    'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 5M11 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  tools: 'M14 4a6 6 0 0 0-2 6L3 19a2 2 0 0 0 3 3l9-9a6 6 0 0 0 7-8l-4 4-3-3 4-4a6 6 0 0 0-5 2Z',
  compress: 'M5 2h9l5 5v15H5zM14 2v6h5M9 9l2.5 2.5L14 9m-5 9 2.5-2.5L14 18',
  merge: 'M9 3h8l4 4v10h-5M17 3v5h4M3 8h9l4 4v10H3zM6 15h6m-3-3v6',
  minimize: 'M3 9h6V3m12 6h-6V3M3 15h6v6m12-6h-6v6M3 3l6 6M21 3l-6 6M3 21l6-6m12 6-6-6',
  key: 'M21.5 8a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0M12 12 3 21M5 19l-2-2m5-1-2-2M16.5 7.5h.1',
  cut: 'M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 8l12 12M8 16 20 4',
  convert: 'M3 8h17l-5-5m6 13H4l5 5',
  qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4m0-3v.1M14 18v3h3m4 0h-.1M6.5 6.5h.1m10.9 0h.1m-11 11h.1',
  resize: 'M9 3H3v6M15 3h6v6M3 15v6h6m6 0h6v-6M3 3l6 6m12-6-6 6M3 21l6-6m12 6-6-6',
  rotate: 'M3 11a9 9 0 1 1 2 7M3 4v7h7M10 9h5v7h-5z',
  clean: 'M12 3l8 3v6q-1 7-8 10-7-3-8-10V6zM9 12h6',
  csv: 'M8 3H6q-2 0-2 3v3q0 3-3 3 3 0 3 3v3q0 3 2 3h2m8-18h2q2 0 2 3v3q0 3 3 3-3 0-3 3v3q0 3-2 3h-2M9 12h.2m3 0h.2m3 0h.2',
  upload: 'M4 15v5h16v-5M12 15V3m-5 5 5-5 5 5',
  download: 'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  check: 'M4 12l5 5L20 6',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach((el) => (el.outerHTML = icon(el.dataset.i)));
const tools = [
  [
    'compress-pdf',
    'Compress PDF',
    'Reduce PDF file size for easier sharing and storage.',
    'PDF',
    'compress',
    '#e74a50',
  ],
  [
    'merge-pdf',
    'Merge PDFs',
    'Combine multiple PDFs into a single document.',
    'PDF',
    'merge',
    '#8051eb',
  ],
  [
    'compress-image',
    'Compress image',
    'Shrink photos while balancing quality and file size.',
    'Images',
    'minimize',
    '#0d9c78',
  ],
  [
    'password',
    'Password generator',
    'Create strong, random passwords with custom rules.',
    'Utilities',
    'key',
    '#df8a10',
  ],
  [
    'split-pdf',
    'Split PDF',
    'Extract selected pages or ranges into a new PDF.',
    'PDF',
    'cut',
    '#ed607c',
  ],
  [
    'images-pdf',
    'Images to PDF',
    'Turn JPG, PNG, or WebP images into one PDF.',
    'PDF',
    'image',
    '#3979e6',
  ],
  [
    'resize',
    'Resize image',
    'Change image dimensions while keeping proportions.',
    'Images',
    'resize',
    '#129bb9',
  ],
  [
    'qr',
    'QR code generator',
    'Make a downloadable QR code from a link or text.',
    'Utilities',
    'qr',
    '#7951d9',
  ],
  [
    'rotate',
    'Rotate PDF',
    'Rotate all pages or just the ones you select.',
    'PDF',
    'rotate',
    '#ef7034',
  ],
  [
    'convert',
    'Convert image',
    'Switch between PNG, JPEG, and WebP formats.',
    'Images',
    'convert',
    '#4275de',
  ],
  [
    'clean',
    'Remove metadata',
    'Strip location and camera details from photos.',
    'Images',
    'clean',
    '#0b9977',
  ],
  [
    'csv',
    'CSV to JSON',
    'Convert spreadsheet data into structured JSON.',
    'Utilities',
    'csv',
    '#ba4ec4',
  ],
].map(([id, title, description, category, symbol, color]) => ({
  id,
  title,
  description,
  category,
  symbol,
  color,
}));
const symbol = (t) => `<span class="symbol" style="--tone:${t.color}">${icon(t.symbol)}</span>`;
const read = (key) => {
  try {
    return localStorage.getItem('lk-' + key);
  } catch {
    return null;
  }
};
const save = (key, val) => {
  try {
    localStorage.setItem('lk-' + key, val);
  } catch {}
};
const stars = new Set(
  (read('stars') || '').split(',').filter((id) => tools.some((t) => t.id === id)),
);
let favorites = false,
  category = 'All tools';
function theme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  $('theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('theme').title = 'Switch to ' + (dark ? 'light' : 'dark') + ' mode';
  $('theme').setAttribute('aria-label', $('theme').title);
}
theme(read('theme') === 'dark');
$('theme').onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  theme(dark);
  save('theme', dark ? 'dark' : 'light');
};
$('categories').innerHTML = ['All tools', 'PDF', 'Images', 'Utilities']
  .map(
    (c, i) =>
      `<button data-category="${c}">${icon(['grid', 'doc', 'image', 'tools'][i])}${c}</button>`,
  )
  .join('');
function render() {
  $('all').setAttribute('aria-pressed', !favorites);
  $('favorites').setAttribute('aria-pressed', favorites);
  $('saved').textContent = stars.size || '';
  document
    .querySelectorAll('[data-category]')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.category === category));
  const words = $('search').value.toLowerCase().trim().split(/\s+/);
  const list = tools.filter(
    (t) =>
      (!favorites || stars.has(t.id)) &&
      (category === 'All tools' || t.category === category) &&
      words.every((w) =>
        [t.title, t.description, t.category, t.id].join(' ').toLowerCase().includes(w),
      ),
  );
  $('grid').innerHTML = list
    .map((t) => {
      const marked = stars.has(t.id);
      const label = (marked ? 'Remove from favorites' : 'Add to favorites') + ' · ' + t.title;
      return `<article class="card"><a href="#${t.id}">${symbol(t)}<h2>${t.title}</h2><p>${t.description}</p></a><button class="star square" title="${label}" aria-label="${label}" aria-pressed="${marked}" data-star="${t.id}">${icon('star')}</button></article>`;
    })
    .join('');
  $('empty').hidden = !!list.length;
  const none = favorites && !stars.size;
  $('empty').querySelector('h2').textContent = none ? 'No favorites yet' : 'No matching tools';
  $('empty').querySelector('p').textContent = none
    ? 'Select the star on a tool to save it here.'
    : 'Try another search or category.';
}
$('grid').onclick = (e) => {
  const id = e.target.closest('[data-star]')?.dataset.star;
  if (!id) return;
  if (stars.has(id)) stars.delete(id);
  else stars.add(id);
  save('stars', [...stars].join(','));
  render();
  document.querySelector('[data-star="' + id + '"]')?.focus({ preventScroll: true });
};
$('categories').onclick = (e) => {
  const selected = e.target.closest('button');
  if (selected) {
    category = selected.dataset.category;
    render();
  }
};
function view(onlyStars = false) {
  favorites = onlyStars;
  category = 'All tools';
  $('search').value = '';
  render();
}
$('favorites').onclick = () => view(true);
$('all').onclick = $('reset').onclick = () => view();
document.querySelector('.brand').onclick = () => view();
$('search').oninput = render;
const dialog = document.querySelector('dialog');
document.onkeydown = (e) => {
  if (
    e.key === '/' &&
    !dialog.open &&
    document.activeElement !== $('search') &&
    !e.ctrlKey &&
    !e.metaKey
  ) {
    e.preventDefault();
    $('search').focus();
  }
};
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker
    .register('./worker.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      $('offline').innerHTML = icon('check') + 'Ready offline';
    })
    .catch(() => {});
}

const imageExt = ['png', 'jpg', 'jpeg', 'webp'];
const bytes = (n) =>
  n < 1024
    ? n + ' B'
    : n < 1048576
      ? (n / 1024).toFixed(1) + ' KB'
      : (n / 1048576).toFixed(2) + ' MB';
const field = (label, input) => '<label class="field">' + label + input + '</label>';
const select = (id, items) =>
  '<select id="' +
  id +
  '">' +
  Object.entries(items)
    .map(([k, v]) => '<option value="' + k + '">' + v + '</option>')
    .join('') +
  '</select>';
const slider = (label, id, min, max, value) =>
  field(
    label + ' <output id="level">' + value + '</output>',
    `<input type="range" id="${id}" min="${min}" max="${max}" value="${value}">`,
  );
const modes = {
  'compress-pdf':
    field(
      'Compression mode',
      select('mode', {
        compact: 'Optimize structure · preserve text',
        balanced: 'Balanced · flatten at 120 dpi',
        small: 'Smallest · flatten at 85 dpi',
      }),
    ) + '<p class="hint" id="modeNote"></p>',
  'split-pdf':
    field('Pages to extract', '<input id="pages" placeholder="1, 3-5, 8" autocomplete="off">') +
    '<p class="hint">Pages appear in the order you enter them.</p>',
  rotate:
    field(
      'Rotate clockwise',
      select('angle', { 90: '90 degrees', 180: '180 degrees', 270: '270 degrees' }),
    ) +
    field(
      'Pages (leave blank for all)',
      '<input id="pages" placeholder="All pages" autocomplete="off">',
    ),
  'compress-image':
    slider('JPEG quality ·', 'quality', 15, 95, 75) +
    '<p class="hint">Exports a JPEG. Transparent areas become white.</p>',
  resize:
    field('Width in pixels', '<input id="width" type="number" min="1" max="8192" value="1200">') +
    '<p class="hint">Height adjusts automatically. Output is PNG.</p>',
  convert: field(
    'Output format',
    select('format', { png: 'PNG', jpeg: 'JPEG (white background)', webp: 'WebP' }),
  ),
  clean:
    '<p class="hint">Rebuilds a PNG from visible pixels. Text or faces in the picture remain visible.</p>',
  csv: '<p class="hint">Use UTF-8 CSV with unique headers. Values stay as text to preserve leading zeros.</p>',
  'images-pdf':
    '<p class="hint">One page per image in the order shown. Transparent areas appear white.</p>',
};
let session;
function discard() {
  if (!session) return;
  if (session.url) URL.revokeObjectURL(session.url);
  session.cancelled = true;
  session.stop?.();
  $('panel').oninput = null;
  session = null;
  $('panel').replaceChildren();
}
function closeTool() {
  discard();
  dialog.close();
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  document.title = 'LocalKit · Private browser tools';
}
$('close').onclick = closeTool;
dialog.oncancel = (e) => {
  e.preventDefault();
  closeTool();
};
dialog.onclick = (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
  )
    closeTool();
};
$('privacy').onclick = () => {
  location.hash = 'privacy';
};
function route() {
  const id = location.hash.slice(1);
  const tool = tools.find((t) => t.id === id);
  if (!tool && id !== 'privacy') {
    closeTool();
    return;
  }
  discard();
  session = { id, files: [], url: null, cancelled: false };
  $('toolIcon').innerHTML = symbol(tool || { symbol: 'shield', color: '#159870' });
  $('title').textContent = tool?.title || 'How privacy works';
  document.title = $('title').textContent + ' · LocalKit';
  if (!tool) {
    $('panel').innerHTML = `<h3>Your files stay in your browser</h3>
    <p>LocalKit reads files you select into memory and processes them on your device. No file contents, passwords, or results are submitted to a server.</p>
    <h3>What gets saved</h3><p>LocalKit stores favorite tool IDs and your theme in this browser. It caches the app itself for offline use when available. Closing a tool releases the app’s references to inputs and results. Downloads and anything you copy remain under your control.</p>
    <h3>What goes online</h3><p>GitHub Pages serves the app and can receive ordinary website requests, such as your IP address. There are no analytics scripts. External links open GitHub. No internet connection is needed once the offline indicator appears.</p>
    <h3>Check for yourself</h3><p>Go offline and try a tool, or <a href="https://github.com/harshil734/privacy-first-toolkit">inspect the source code</a>. Use a trusted browser and device for sensitive files.</p>`;
  } else if (id === 'password') passwordTool();
  else fileTool(tool);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function status(text = '', bad = false) {
  $('status').textContent = text;
  $('status').className = bad ? 'error' : '';
}
function resetResult() {
  if (session.url) URL.revokeObjectURL(session.url);
  session.url = null;
  $('result').replaceChildren();
  status();
}
function passwordTool() {
  $('panel').innerHTML =
    `<p class="intro">Generated locally using your browser’s cryptographic random number generator.</p>
    <div id="password" class="password" aria-label="Generated password" tabindex="0"></div>
    ${slider('Length ·', 'length', 12, 64, 20)}
    <div class="row">${[
      ['upper', 'Uppercase'],
      ['lower', 'Lowercase'],
    ]
      .map(
        ([id, label]) =>
          '<label class="field"><input type="checkbox" checked id="' +
          id +
          '">' +
          label +
          '</label>',
      )
      .join('')}</div>
    <div class="row"><label class="field"><input type="checkbox" checked id="numbers">Numbers</label><label class="field"><input type="checkbox" checked id="special">Symbols</label></div>
    <div class="actions"><button class="secondary" id="again">Regenerate</button><button class="primary" id="copy">Copy password</button></div><div id="status" role="status"></div>`;
  const generate = () => {
    $('level').textContent = $('length').value;
    const keys = [...$('panel').querySelectorAll(':checked')].map((c) => c.id);
    $('copy').disabled = !keys.length;
    $('password').textContent = keys.length ? password(+$('length').value, keys) : '';
    status(keys.length ? '' : 'Select a character type.', true);
  };
  $('panel').oninput = generate;
  $('again').onclick = generate;
  const owner = session;
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('password').textContent);
      if (session === owner) status('Copied to your clipboard.');
    } catch {
      if (session === owner) status('Select the password and copy it manually.', true);
    }
  };
  generate();
}
function fileTool(tool) {
  const { id } = tool;
  const multi = ['merge-pdf', 'images-pdf'].includes(id);
  const isQR = id === 'qr';
  const formats =
    id === 'csv'
      ? ['csv']
      : ['merge-pdf', 'compress-pdf', 'split-pdf', 'rotate'].includes(id)
        ? ['pdf']
        : imageExt;
  const accept = formats.map((f) => '.' + f).join(',');
  const limit = id === 'csv' ? 5 : 50;
  const input = isQR
    ? `<label class="field">Link or text<textarea id="text" placeholder="https://example.com" autocomplete="off" spellcheck="false" rows="3" maxlength="1200"></textarea></label>`
    : `<input type="file" hidden id="file" accept="${accept}" ${multi ? 'multiple' : ''}>
  <button class="drop" id="drop">${icon('upload')}<span>Choose ${multi ? 'files' : 'a file'} or drop here</span>
    <small>${formats
      .filter((f) => f !== 'jpeg')
      .join(', ')
      .toUpperCase()} · ${limit} MB max${multi ? ' total' : ''}</small></button><div id="files"></div>`;
  $('panel').innerHTML =
    `<p class="intro">${tool.description}</p>${input}<div id="settings">${modes[id] || ''}</div>
    <div class="actions"><button id="run" class="primary">${{ qr: 'Generate QR code', 'split-pdf': 'Extract pages', csv: 'Convert to JSON', 'images-pdf': 'Create PDF' }[id] || tool.title}</button></div>
    <div id="status" role="status"></div><div id="result"></div>`;
  const current = session;
  const files = current.files;
  function update() {
    resetResult();
    if ($('level')) $('level').textContent = $('quality').value;
    if ($('modeNote')) {
      const flat = $('mode').value !== 'compact';
      $('modeNote').className = flat ? 'warning' : 'hint';
      $('modeNote').textContent = flat
        ? 'Creates image-only pages. Selectable text, links, forms, and signatures will be lost. Review the result before use.'
        : 'Rewrites PDF structure without rasterizing pages. Some files may not shrink.';
    }
    $('run').disabled = isQR
      ? !$('text').value.trim()
      : files.length < (id === 'merge-pdf' ? 2 : 1);
  }
  $('panel').oninput = update;
  function list() {
    $('files').innerHTML = files
      .map(
        (f, i) =>
          `<div class="item"><strong></strong><small>${bytes(f.size)}</small>${multi ? `<button aria-label="Move file ${i + 1} up" class="square" data-dir="-1" ${i === 0 ? 'disabled' : ''}>${icon('up')}</button><button aria-label="Move file ${i + 1} down" class="square" data-dir="1" ${i === files.length - 1 ? 'disabled' : ''}>${icon('down')}</button>` : ''}<button aria-label="Remove file ${i + 1}" class="square" data-dir="0">${icon('close')}</button></div>`,
      )
      .join('');
    [...$('files').children].forEach((row, i) => {
      row.querySelector('strong').textContent = files[i].name;
      row.querySelectorAll('button').forEach(
        (button) =>
          (button.onclick = () => {
            const j = i + Number(button.dataset.dir);
            if (j === i) files.splice(i, 1);
            else [files[i], files[j]] = [files[j], files[i]];
            list();
          }),
      );
    });
    update();
  }
  if (!isQR) {
    function take(selected) {
      if (!selected.length || current.busy) return;
      const next = [...(multi ? files : []), ...selected];
      if (next.length > (multi ? 30 : 1))
        return status(multi ? 'Choose up to 30 files.' : 'Choose one file at a time.', true);
      if (next.some((f) => !f.size || !formats.includes(f.name.split('.').pop().toLowerCase())))
        return status('Choose a nonempty file in a listed format.', true);
      if (next.reduce((sum, f) => sum + f.size, 0) > limit * 1048576)
        return status('Keep the total under ' + limit + ' MB.', true);
      files.splice(0, files.length, ...next);
      list();
      if (id === 'merge-pdf' && files.length === 1) status('Add at least one more PDF to merge.');
    }
    const drop = $('drop');
    drop.onclick = () => $('file').click();
    $('file').onchange = (e) => {
      take([...e.target.files]);
      e.target.value = '';
    };
    drop.ondragover = (e) => {
      e.preventDefault();
      drop.classList.add('active');
    };
    drop.ondragleave = () => drop.classList.remove('active');
    drop.ondrop = (e) => {
      e.preventDefault();
      drop.classList.remove('active');
      take([...e.dataTransfer.files]);
    };
  }
  $('run').onclick = async () => {
    resetResult();
    current.busy = true;
    const controls = [...$('panel').querySelectorAll('input,select,textarea,button')].filter(
      (el) => !el.disabled,
    );
    controls.forEach((c) => (c.disabled = true));
    status('Processing locally…');
    const options = Object.fromEntries(
      [...$('panel').querySelectorAll('input,select,textarea')].map((el) => [el.id, el.value]),
    );
    try {
      const output = await processFiles(current, options);
      if (current !== session) return;
      status();
      present(output);
    } catch (e) {
      if (current === session)
        status(
          e instanceof Error ? e.message : 'Cannot process this input. Try a different file.',
          true,
        );
    } finally {
      controls.forEach((c) => (c.disabled = false));
      current.busy = false;
    }
  };
  update();
}
function present({ blob, name, summary }) {
  const owner = session;
  owner.url = URL.createObjectURL(blob);
  const image = blob.type.startsWith('image/');
  $('result').innerHTML =
    `<div class="result">${image ? '<img alt="Output preview">' : ''}<strong></strong><p></p><button class="primary">${icon('download')}Download ${name.split('.').pop().toUpperCase()}</button></div>`;
  const box = $('result').firstElementChild;
  if (image) box.querySelector('img').src = owner.url;
  box.querySelector('strong').textContent = summary;
  box.querySelector('p').textContent = name + ' · ' + bytes(blob.size);
  box.querySelector('button').onclick = () => {
    const a = document.createElement('a');
    a.href = owner.url;
    a.download = name;
    a.click();
  };
  box.scrollIntoView({ block: 'nearest' });
}
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', (e) => e.preventDefault());
window.addEventListener('hashchange', route);
const frame = () => new Promise((resolve) => setTimeout(resolve, 0));
function progress(owner, text) {
  if (owner.cancelled) throw Error('Cancelled');
  status(text);
}
function canvas(w, h) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return el;
}
function encode(c, format = 'png', quality = 0.92) {
  return new Promise((resolve, reject) =>
    c.toBlob(
      (blob) => {
        if (!blob || blob.type !== 'image/' + format)
          reject(Error('This browser cannot encode the selected format.'));
        else resolve(blob);
      },
      'image/' + format,
      quality,
    ),
  );
}
async function pixels(file, width, white) {
  let img;
  try {
    img = await createImageBitmap(file);
  } catch {
    throw Error('Could not read the image. Try a valid JPG, PNG, or WebP file.');
  }
  try {
    const [w, h] = resized(img.width, img.height, width ?? img.width);
    const c = canvas(w, h);
    const ctx = c.getContext('2d');
    if (white) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, w, h);
    return c;
  } finally {
    img.close();
  }
}
function difference(before, after) {
  const reduction = Math.round((1 - after / before) * 100);
  return after >= before
    ? 'No size savings. Keep the original.'
    : bytes(before) + ' → ' + bytes(after) + ' · ' + (reduction || '<1') + '% smaller';
}
async function qrImage(value) {
  const raw = new TextEncoder().encode(value);
  if (raw.length > 1200) throw Error('Shorten the content to 1,200 UTF-8 bytes or less.');
  qr.stringToBytes = (text) => Array.from(new TextEncoder().encode(text));
  const matrix = qr(0, 'M');
  matrix.addData(value, 'Byte');
  matrix.make();
  const n = matrix.getModuleCount(),
    scale = Math.max(5, Math.ceil(600 / (n + 8)));
  const size = (n + 8) * scale;
  const c = canvas(size, size),
    ctx = c.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = 'black';
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (matrix.isDark(y, x)) ctx.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
  return { blob: await encode(c), name: 'qr-code.png', summary: size + ' × ' + size + ' px' };
}
async function flatten(owner, file, dpi, out) {
  let task;
  try {
    const reader = await import('./lib/pdf.min.mjs');
    reader.GlobalWorkerOptions.workerSrc = new URL('lib/pdf.worker.min.mjs', import.meta.url).href;
    task = reader.getDocument({
      data: await file.arrayBuffer(),
      useWasm: false,
      stopAtErrors: true,
      isEvalSupported: false,
      maxImageSize: 32000000,
    });
    owner.stop = () => task.destroy();
    const pdf = await task.promise;
    if (pdf.numPages > 100) throw Error('Flatten up to 100 pages at once.');
    for (let i = 1; i <= pdf.numPages; i++) {
      progress(owner, 'Rendering page ' + i + ' of ' + pdf.numPages + '…');
      const page = await pdf.getPage(i);
      const base = page.getViewport({ scale: 1 });
      const view = page.getViewport({
        scale: Math.min(dpi / 72, 3500 / Math.max(base.width, base.height)),
      });
      const c = canvas(Math.ceil(view.width), Math.ceil(view.height));
      await page.render({ canvasContext: c.getContext('2d'), viewport: view }).promise;
      const jpeg = await encode(c, 'jpeg', dpi > 100 ? 0.76 : 0.56);
      const img = await out.embedJpg(await jpeg.arrayBuffer());
      out
        .addPage([base.width, base.height])
        .drawImage(img, { x: 0, y: 0, width: base.width, height: base.height });
      c.width = 0;
      page.cleanup();
    }
  } catch (e) {
    if (e.message === 'Flatten up to 100 pages at once.') throw e;
    throw Error(
      'Could not render this PDF. Use an unlocked PDF in a current browser, or try Optimize structure.',
    );
  } finally {
    if (task) await task.destroy();
    owner.stop = null;
  }
}
async function pdfTool(owner, opts) {
  const { PDFDocument, degrees } = window.PDFLib;
  const { files, id } = owner;
  let out = await PDFDocument.create();
  for (const [i, file] of files.entries()) {
    progress(owner, 'Processing file ' + (i + 1) + ' of ' + files.length + '…');
    if (id === 'images-pdf') {
      const c = await pixels(file, null, true);
      const image = await out.embedJpg(await (await encode(c, 'jpeg')).arrayBuffer());
      const scale = Math.min(1, 842 / Math.max(image.width, image.height));
      const { width, height } = image.scale(scale);
      out.addPage([width, height]).drawImage(image, { width, height, x: 0, y: 0 });
      c.width = 0;
    } else if (id === 'compress-pdf' && opts.mode !== 'compact') {
      await flatten(owner, file, opts.mode === 'small' ? 85 : 120, out);
    } else {
      let src;
      try {
        src = await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
      } catch {
        throw Error('Choose a valid, unlocked PDF. Password-protected files are unsupported.');
      }
      const count = src.getPageCount();
      if (!count || count > 500) throw Error('Choose a PDF with 1 to 500 pages.');
      if (id === 'compress-pdf') out = src;
      else if (id === 'rotate') {
        const indexes = opts.pages.trim() ? pages(opts.pages, count) : src.getPageIndices();
        for (const index of new Set(indexes)) {
          const p = src.getPage(index);
          p.setRotation(degrees((p.getRotation().angle + Number(opts.angle)) % 360));
        }
        out = src;
      } else {
        const indexes = id === 'split-pdf' ? pages(opts.pages, count) : src.getPageIndices();
        if (indexes.length + out.getPageCount() > 500)
          throw Error('Keep the output under 501 pages.');
        for (const p of await out.copyPages(src, indexes)) out.addPage(p);
      }
    }
    await frame();
  }
  progress(owner, 'Preparing your PDF…');
  const blob = new Blob([await out.save({ useObjectStreams: true })], { type: 'application/pdf' });
  const n = out.getPageCount();
  const name =
    {
      'merge-pdf': 'merged',
      'split-pdf': 'extracted',
      rotate: 'rotated',
      'images-pdf': 'images',
      'compress-pdf': 'compressed',
    }[id] + '.pdf';
  return {
    blob,
    name,
    summary:
      id === 'compress-pdf'
        ? difference(files[0].size, blob.size)
        : n + (n === 1 ? ' page' : ' pages') + ' ready',
  };
}
async function processFiles(owner, opts) {
  const { id, files } = owner;
  const file = files[0];
  if (id === 'qr') return qrImage(opts.text);
  if (id === 'csv') {
    const raw = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
    const parsed = window.Papa.parse(raw, { delimiter: ',', skipEmptyLines: true });
    if (parsed.errors.length) throw Error('Check the quotation marks and delimiters in this CSV.');
    const data = records(parsed.data);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    return {
      blob,
      name: 'converted.json',
      summary: data.length + (data.length === 1 ? ' record' : ' records') + ' ready',
    };
  }
  if (id.endsWith('pdf') || id === 'rotate') return pdfTool(owner, opts);
  const type = id === 'compress-image' ? 'jpeg' : opts.format || 'png';
  const c = await pixels(file, id === 'resize' ? Number(opts.width) : null, type === 'jpeg');
  const blob = await encode(c, type, opts.quality ? Number(opts.quality) / 100 : 0.93);
  const summary =
    id === 'compress-image'
      ? difference(file.size, blob.size)
      : c.width + ' × ' + c.height + ' px · ' + type.toUpperCase();
  c.width = 0;
  return {
    blob,
    name:
      { clean: 'clean', convert: 'converted', resize: 'resized', 'compress-image': 'compressed' }[
        id
      ] +
      '.' +
      (type === 'jpeg' ? 'jpg' : type),
    summary,
  };
}
route();
