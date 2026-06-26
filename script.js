/* ================================================================
   CodePad — script.js
   Complete editor logic: tabs, run, output, snippets, settings
================================================================ */

"use strict";

/* ================================================================
   1. SNIPPETS LIBRARY
================================================================ */
const SNIPPETS = {
  js: [
    {
      title: "Hello World",
      desc: "console.log basics",
      code: `// Hello World in JavaScript
console.log("Hello, World!");
console.log("Welcome to CodePad 🚀");`,
    },
    {
      title: "Array Methods",
      desc: "map / filter / reduce",
      code: `const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map — double each value
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// filter — keep only even numbers
const evens = numbers.filter(n => n % 2 === 0);
console.log("Evens:", evens);

// reduce — sum all values
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum);`,
    },
    {
      title: "Async / Await",
      desc: "Fetch API example",
      code: `async function fetchTodo() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );
    const data = await response.json();
    console.log("Fetched data:", data);
    console.log("Title:", data.title);
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}

fetchTodo();`,
    },
    {
      title: "ES6 Class",
      desc: "OOP with classes",
      code: `class Animal {
  constructor(name, sound) {
    this.name  = name;
    this.sound = sound;
  }

  speak() {
    return \`\${this.name} says "\${this.sound}!"\`;
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name, "Woof");
  }

  fetch(item) {
    return \`\${this.name} fetches the \${item}!\`;
  }
}

const dog = new Dog("Rex");
console.log(dog.speak());
console.log(dog.fetch("ball"));`,
    },
    {
      title: "Promises",
      desc: "Promise chain",
      code: `function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runSteps() {
  console.log("Starting...");
  await wait(200);
  console.log("Step 1 complete");
  await wait(200);
  console.log("Step 2 complete");
  await wait(200);
  console.log("All done! ✔");
}

runSteps();`,
    },
    {
      title: "Destructuring",
      desc: "Object & array",
      code: `// Object destructuring
const user = { name: "Alice", age: 28, city: "New York" };
const { name, age, city } = user;
console.log(name, age, city);

// Array destructuring
const [first, second, ...rest] = [10, 20, 30, 40, 50];
console.log("First:", first);
console.log("Second:", second);
console.log("Rest:", rest);

// Nested destructuring
const { address: { street } = { street: "N/A" } } = {};
console.log("Street:", street);`,
    },
    {
      title: "Closures",
      desc: "Counter with closure",
      code: `function makeCounter(start = 0) {
  let count = start;

  return {
    increment() { return ++count; },
    decrement() { return --count; },
    reset()     { count = start; return count; },
    value()     { return count; },
  };
}

const counter = makeCounter(0);
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.increment()); // 3
console.log(counter.decrement()); // 2
console.log(counter.value());     // 2
counter.reset();
console.log(counter.value());     // 0`,
    },
    {
      title: "Regex",
      desc: "Pattern matching",
      code: `const email   = "user@example.com";
const emailRx = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
console.log("Valid email:", emailRx.test(email));

const text    = "The quick brown fox jumps over the lazy dog.";
const words   = text.match(/\\b\\w{4,}\\b/g);
console.log("4+ letter words:", words);

const result  = "Hello World".replace(/world/i, "CodePad");
console.log(result);`,
    },
  ],

  html: [
    {
      title: "Basic Page",
      desc: "HTML5 boilerplate",
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Page</title>
  <style>
    body {
      font-family: sans-serif;
      max-width: 800px;
      margin: 40px auto;
      padding: 0 20px;
      background: #0d1117;
      color: #e6edf3;
    }
    h1 { color: #58a6ff; }
    p  { color: #8b949e; line-height: 1.6; }
  </style>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Welcome to my first web page. Edit this and click Run to preview!</p>
</body>
</html>`,
    },
    {
      title: "Form",
      desc: "Input & validation",
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <style>
    body  { font-family: sans-serif; padding: 30px; background: #0d1117; color: #e6edf3; }
    label { display: block; margin-bottom: 14px; }
    input { display: block; margin-top: 4px; padding: 8px 12px; border-radius: 6px;
            border: 1px solid #30363d; background: #161b22; color: #e6edf3; width: 280px; }
    button{ padding: 9px 22px; background: #58a6ff; color: #0d1117;
            border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }
    button:hover { background: #79c0ff; }
    #msg  { margin-top: 14px; color: #3fb950; }
  </style>
</head>
<body>
  <h2>Contact Form</h2>
  <label>Name<input type="text" id="name" placeholder="Your name"/></label>
  <label>Email<input type="email" id="email" placeholder="you@example.com"/></label>
  <button onclick="submit()">Submit</button>
  <p id="msg"></p>
  <script>
    function submit() {
      const n = document.getElementById('name').value.trim();
      const e = document.getElementById('email').value.trim();
      if (!n || !e) { document.getElementById('msg').textContent = '⚠ Fill in all fields.'; return; }
      document.getElementById('msg').textContent = \`✔ Thanks, \${n}! We'll email you at \${e}.\`;
    }
  <\/script>
</body>
</html>`,
    },
    {
      title: "Card Grid",
      desc: "CSS Grid layout",
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <style>
    body  { font-family: sans-serif; padding: 24px; background: #0d1117; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
    .card { background: #161b22; border: 1px solid #30363d; border-radius: 10px; padding: 20px; color: #e6edf3; }
    .card h3 { margin: 0 0 8px; color: #58a6ff; }
    .card p  { margin: 0; color: #8b949e; font-size: 14px; }
    .tag  { display: inline-block; margin-top: 10px; padding: 2px 10px; background: #1c2330;
            border-radius: 20px; font-size: 12px; color: #3fb950; border: 1px solid #30363d; }
  </style>
</head>
<body>
  <div class="grid">
    <div class="card"><h3>HTML</h3><p>Structure of the web.</p><span class="tag">Markup</span></div>
    <div class="card"><h3>CSS</h3><p>Styling and layout.</p><span class="tag">Design</span></div>
    <div class="card"><h3>JavaScript</h3><p>Interactivity and logic.</p><span class="tag">Logic</span></div>
    <div class="card"><h3>Node.js</h3><p>Server-side JavaScript.</p><span class="tag">Backend</span></div>
  </div>
</body>
</html>`,
    },
  ],

  css: [
    {
      title: "Card",
      desc: "Dark card component",
      code: `.card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 24px;
  max-width: 320px;
  font-family: sans-serif;
  color: #e6edf3;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6);
}

.card h2 {
  margin: 0 0 8px;
  color: #58a6ff;
  font-size: 18px;
}

.card p {
  margin: 0;
  color: #8b949e;
  font-size: 14px;
  line-height: 1.6;
}`,
    },
    {
      title: "Button",
      desc: "Styled button states",
      code: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  font-family: sans-serif;
  transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
}

.btn-primary {
  background: #58a6ff;
  color: #0d1117;
  box-shadow: 0 2px 8px rgba(88, 166, 255, 0.3);
}

.btn-primary:hover {
  background: #79c0ff;
  box-shadow: 0 4px 16px rgba(88, 166, 255, 0.5);
}

.btn-primary:active {
  transform: scale(0.97);
}`,
    },
    {
      title: "Flex Layout",
      desc: "Centered flex grid",
      code: `.container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 24px;
  min-height: 100vh;
  background: #0d1117;
}

.box {
  width: 120px;
  height: 120px;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #58a6ff;
  font-family: monospace;
  font-size: 13px;
}`,
    },
  ],

  json: [
    {
      title: "User Object",
      desc: "Sample user JSON",
      code: `{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 28,
  "isActive": true,
  "roles": ["admin", "editor"],
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "country": "USA"
  },
  "preferences": {
    "theme": "dark",
    "language": "en",
    "notifications": true
  }
}`,
    },
    {
      title: "API Response",
      desc: "Paginated list",
      code: `{
  "status": "success",
  "data": {
    "total": 100,
    "page": 1,
    "perPage": 10,
    "items": [
      { "id": 1, "title": "First Item",  "status": "active"   },
      { "id": 2, "title": "Second Item", "status": "inactive" },
      { "id": 3, "title": "Third Item",  "status": "active"   }
    ]
  },
  "meta": {
    "requestId": "abc-123",
    "timestamp": "2025-01-01T00:00:00Z"
  }
}`,
    },
  ],
};

/* ================================================================
   2. DEFAULT CODE per language
================================================================ */
const DEFAULT_CODE = {
  js: `// Welcome to CodePad 🚀
// Press Ctrl+Enter (or click ▶ Run) to execute your code.

function greet(name) {
  return \`Hello, \${name}! Happy coding!\`;
}

const message = greet("Developer");
console.log(message);

// ── Try it yourself ──────────────────────────
const fruits = ["🍎 Apple", "🍌 Banana", "🍇 Grape", "🍓 Strawberry"];
fruits.forEach((fruit, i) => {
  console.log(\`\${i + 1}. \${fruit}\`);
});

console.log("\\nSquares of 1–5:", [1,2,3,4,5].map(n => n ** 2));
`,

  html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HTML Preview</title>
  <style>
    body {
      font-family: 'Segoe UI', sans-serif;
      background: #0d1117;
      color: #e6edf3;
      padding: 32px;
    }
    h1 { color: #58a6ff; margin-bottom: 8px; }
    p  { color: #8b949e; line-height: 1.6; }
    .btn {
      margin-top: 16px;
      padding: 10px 22px;
      background: #58a6ff;
      color: #0d1117;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
    }
    .btn:hover { background: #79c0ff; }
  </style>
</head>
<body>
  <h1>Hello from HTML!</h1>
  <p>Edit this code and click <strong>▶ Run</strong> to preview in a new window.</p>
  <button class="btn" onclick="alert('It works! 🎉')">Click Me</button>
</body>
</html>`,

  css: `/* CSS Preview Mode
   Click Run to see your styles applied to sample elements */

.card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 24px;
  max-width: 300px;
  font-family: 'Segoe UI', sans-serif;
  color: #e6edf3;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
}

.card h2 {
  margin: 0 0 8px;
  color: #58a6ff;
}

.card p {
  margin: 0;
  color: #8b949e;
  font-size: 14px;
  line-height: 1.6;
}`,

  json: `{
  "name": "CodePad",
  "version": "1.0.0",
  "description": "A smooth browser-based code editor for practice",
  "author": "You",
  "features": [
    "Multi-tab editing",
    "Snippet library",
    "Live JS execution",
    "HTML & CSS preview",
    "JSON validation"
  ],
  "languages": ["JavaScript", "HTML", "CSS", "JSON"],
  "theme": "dark"
}`,
};

/* ================================================================
   3. DOM REFERENCES
================================================================ */
const editor       = document.getElementById("code-editor");
const lineNumbersEl= document.getElementById("line-numbers");
const outputEl     = document.getElementById("output");
const tabsEl       = document.getElementById("tabs");
const langSelect   = document.getElementById("lang-select");
const sLangBadge   = document.getElementById("s-lang-badge");
const sLine        = document.getElementById("s-line");
const sCol         = document.getElementById("s-col");
const sChars       = document.getElementById("s-chars");
const sLines       = document.getElementById("s-lines");
const sMsgEl       = document.getElementById("s-msg");
const snippetList  = document.getElementById("snippet-list");
const toastEl      = document.getElementById("toast");
const sidebar      = document.getElementById("sidebar");
const modalOverlay = document.getElementById("modal-overlay");
const fontSizeInput= document.getElementById("font-size-input");
const tabSizeInput = document.getElementById("tab-size-input");
const wrapToggle   = document.getElementById("wrap-toggle");

/* ================================================================
   4. STATE
================================================================ */
let tabs       = [];
let activeTab  = null;
let tabCounter = 0;
let tabSize    = 2;
let toastTimer = null;
let statusTimer= null;

/* ================================================================
   5. LINE NUMBERS
================================================================ */
function updateLineNumbers() {
  const totalLines = editor.value.split("\n").length;
  const activeLine = getActiveLine();
  let html = "";
  for (let i = 1; i <= totalLines; i++) {
    html += `<span class="ln${i === activeLine ? " active-ln" : ""}">${i}</span>`;
  }
  lineNumbersEl.innerHTML = html;
  lineNumbersEl.scrollTop = editor.scrollTop;
}

function getActiveLine() {
  const pos = editor.selectionStart;
  const textBefore = editor.value.substring(0, pos);
  return textBefore.split("\n").length;
}

editor.addEventListener("scroll", () => {
  lineNumbersEl.scrollTop = editor.scrollTop;
});

/* ================================================================
   6. STATUS BAR
================================================================ */
function updateStatus() {
  const val     = editor.value;
  const pos     = editor.selectionStart;
  const before  = val.substring(0, pos);
  const line    = before.split("\n").length;
  const col     = before.split("\n").pop().length + 1;

  sLine.textContent  = line;
  sCol.textContent   = col;
  sChars.textContent = val.length;
  sLines.textContent = val.split("\n").length;
}

function setStatusMsg(msg, duration = 4000) {
  sMsgEl.textContent = msg;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => {
    sMsgEl.textContent = "Ready";
  }, duration);
}

/* ================================================================
   7. TABS
================================================================ */
const LANG_LABEL = {
  js:   "JavaScript",
  html: "HTML",
  css:  "CSS Preview",
  json: "JSON Validate",
};

function createTab(lang = "js", code = null) {
  tabCounter++;
  const id = `tab-${tabCounter}`;
  const tab = {
    id,
    lang,
    name: `${LANG_LABEL[lang] || lang} ${tabCounter}`,
    code: code !== null ? code : DEFAULT_CODE[lang],
    modified: false,
  };
  tabs.push(tab);
  renderTabs();
  switchTab(id);
}

function renderTabs() {
  // Remove old tab elements (keep the + button)
  tabsEl.querySelectorAll(".tab").forEach((el) => el.remove());
  const addBtn = document.getElementById("new-tab-btn");

  tabs.forEach((t) => {
    const el = document.createElement("div");
    el.className = "tab" + (t.id === (activeTab && activeTab.id) ? " active" : "");
    if (t.modified) el.classList.add("modified");
    el.dataset.id = t.id;
    el.innerHTML = `
      <span class="tab-dot"></span>
      <span class="tab-name">${t.name}</span>
      <span class="tab-close" data-id="${t.id}" title="Close tab">×</span>
    `;
    el.addEventListener("click", (e) => {
      if (e.target.classList.contains("tab-close")) {
        closeTab(t.id);
        return;
      }
      switchTab(t.id);
    });
    tabsEl.insertBefore(el, addBtn);
  });
}

function switchTab(id) {
  // Save current editor content back to the old tab
  if (activeTab) {
    activeTab.code = editor.value;
  }
  activeTab = tabs.find((t) => t.id === id);
  if (!activeTab) return;

  editor.value  = activeTab.code;
  langSelect.value = activeTab.lang;
  updateLangBadge();
  updateLineNumbers();
  updateStatus();
  renderTabs();
  renderSnippets();
}

function closeTab(id) {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx === -1) return;
  tabs.splice(idx, 1);
  if (tabs.length === 0) {
    createTab("js");
    return;
  }
  const next = tabs[Math.min(idx, tabs.length - 1)];
  switchTab(next.id);
}

function saveCurrent() {
  if (activeTab) {
    activeTab.code     = editor.value;
    activeTab.modified = true;
    renderTabs();
  }
}

document.getElementById("new-tab-btn").addEventListener("click", () => {
  createTab(langSelect.value);
});

/* ================================================================
   8. LANGUAGE CHANGE
================================================================ */
function updateLangBadge() {
  const lang = activeTab ? activeTab.lang : "js";
  sLangBadge.textContent = "● " + (LANG_LABEL[lang] || lang);
}

langSelect.addEventListener("change", () => {
  if (!activeTab) return;
  activeTab.lang = langSelect.value;
  // Prompt before replacing content
  if (
    activeTab.modified &&
    !confirm("Switch language? This will replace the current code with a template.")
  ) {
    langSelect.value = activeTab.lang;
    return;
  }
  activeTab.code     = DEFAULT_CODE[langSelect.value];
  activeTab.modified = false;
  editor.value       = activeTab.code;
  updateLangBadge();
  updateLineNumbers();
  updateStatus();
  renderSnippets();
});

/* ================================================================
   9. SNIPPETS
================================================================ */
function renderSnippets() {
  const lang = activeTab ? activeTab.lang : "js";
  const list = SNIPPETS[lang] || [];
  snippetList.innerHTML = "";

  if (list.length === 0) {
    snippetList.innerHTML = `<div class="snippet-item"><small>No snippets for this language.</small></div>`;
    return;
  }

  list.forEach((s) => {
    const el = document.createElement("div");
    el.className = "snippet-item";
    el.innerHTML = `${s.title}<small>${s.desc}</small>`;
    el.title = "Click to load this snippet";
    el.addEventListener("click", () => {
      editor.value = s.code;
      if (activeTab) {
        activeTab.code     = s.code;
        activeTab.modified = true;
      }
      updateLineNumbers();
      updateStatus();
      showToast(`Snippet loaded: ${s.title}`, "success");
    });
    snippetList.appendChild(el);
  });
}

/* ================================================================
   10. RUN CODE
================================================================ */
function runCode() {
  const lang = activeTab ? activeTab.lang : "js";
  const code = editor.value.trim();

  if (!code) {
    showToast("Nothing to run — editor is empty.", "error");
    return;
  }

  clearOutputEl();

  switch (lang) {
    case "js":   runJS(code);   break;
    case "html": runHTML(code); break;
    case "css":  runCSS(code);  break;
    case "json": runJSON(code); break;
  }
}

/* ── JavaScript ─────────────────────────────────── */
function runJS(code) {
  appendOut("▶  Running JavaScript…", "out-info");
  appendOut("─".repeat(44), "out-sep");

  const start = performance.now();

  // Intercept console methods
  const orig = {
    log:   console.log,
    warn:  console.warn,
    error: console.error,
    info:  console.info,
    table: console.table,
  };

  console.log   = (...a) => { appendOut(a.map(fmt).join("  "),        "out-log");   orig.log(...a); };
  console.warn  = (...a) => { appendOut("⚠  " + a.map(fmt).join("  "), "out-warn");  orig.warn(...a); };
  console.error = (...a) => { appendOut("✖  " + a.map(fmt).join("  "), "out-error"); orig.error(...a); };
  console.info  = (...a) => { appendOut("ℹ  " + a.map(fmt).join("  "), "out-info");  orig.info(...a); };
  console.table = (data) => {
    if (Array.isArray(data) || typeof data === "object") {
      appendOut(JSON.stringify(data, null, 2), "out-log");
    }
    orig.table(data);
  };

  try {
    // eslint-disable-next-line no-new-func
    new Function(code)();
    const ms = (performance.now() - start).toFixed(2);
    appendOut("─".repeat(44), "out-sep");
    appendOut(`✔  Finished in ${ms}ms`, "out-success");
    setStatusMsg("Ran successfully ✔");
    showToast("Code ran successfully!", "success");
  } catch (err) {
    appendOut("─".repeat(44), "out-sep");
    appendOut(`✖  ${err.name}: ${err.message}`, "out-error");
    if (err.stack) {
      const stackLines = err.stack.split("\n").slice(1, 3);
      stackLines.forEach((l) => appendOut("   " + l.trim(), "out-error"));
    }
    setStatusMsg("Error — check output");
    showToast(`${err.name}: ${err.message}`, "error");
  } finally {
    Object.assign(console, orig);
  }
}

/* ── HTML ────────────────────────────────────────── */
function runHTML(code) {
  appendOut("▶  Opening HTML preview…", "out-info");
  const win = window.open("", "_blank", "width=800,height=600,menubar=no,toolbar=no,scrollbars=yes");
  if (win) {
    win.document.open();
    win.document.write(code);
    win.document.close();
    appendOut("✔  HTML opened in a new window.", "out-success");
    setStatusMsg("HTML preview opened");
    showToast("HTML preview opened!", "success");
  } else {
    appendOut("✖  Popup blocked. Allow popups in your browser and try again.", "out-error");
    showToast("Popup blocked — allow popups", "error");
  }
}

/* ── CSS ──────────────────────────────────────────── */
function runCSS(code) {
  appendOut("▶  Opening CSS preview…", "out-info");
  const previewDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <style>
    body {
      background: #0d1117;
      color: #e6edf3;
      font-family: 'Segoe UI', sans-serif;
      padding: 30px;
    }
    h3 { color: #58a6ff; margin-bottom: 16px; font-size: 13px;
         text-transform: uppercase; letter-spacing: 1px; opacity: 0.6; }
    .preview-section { margin-bottom: 32px; }
    /* ── Your CSS ── */
    ${code}
  </style>
</head>
<body>
  <div class="preview-section">
    <h3>Card Preview</h3>
    <div class="card">
      <h2>Card Title</h2>
      <p>This is sample body text inside the card component to show your styles in action.</p>
    </div>
  </div>
  <div class="preview-section">
    <h3>Button Preview</h3>
    <button class="btn btn-primary">Primary Button</button>
  </div>
  <div class="preview-section container">
    <div class="box">Box 1</div>
    <div class="box">Box 2</div>
    <div class="box">Box 3</div>
  </div>
</body>
</html>`;
  const win = window.open("", "_blank", "width=800,height=600,menubar=no,toolbar=no,scrollbars=yes");
  if (win) {
    win.document.open();
    win.document.write(previewDoc);
    win.document.close();
    appendOut("✔  CSS preview opened.", "out-success");
    setStatusMsg("CSS preview opened");
    showToast("CSS preview opened!", "success");
  } else {
    appendOut("✖  Popup blocked.", "out-error");
    showToast("Popup blocked", "error");
  }
}

/* ── JSON ──────────────────────────────────────────── */
function runJSON(code) {
  appendOut("▶  Validating JSON…", "out-info");
  appendOut("─".repeat(44), "out-sep");
  try {
    const parsed = JSON.parse(code);
    appendOut("✔  Valid JSON!", "out-success");
    appendOut("", "out-log");

    // Type info
    const isArray = Array.isArray(parsed);
    const type    = isArray ? "array" : typeof parsed;
    appendOut(`Type: ${type}`, "out-info");
    if (isArray) {
      appendOut(`Items: ${parsed.length}`, "out-info");
    } else if (type === "object" && parsed !== null) {
      appendOut(`Keys: ${Object.keys(parsed).length}`, "out-info");
    }

    appendOut("", "out-log");
    appendOut("Parsed output:", "out-info");
    appendOut(JSON.stringify(parsed, null, 2), "out-log");
    setStatusMsg("JSON is valid ✔");
    showToast("Valid JSON!", "success");
  } catch (err) {
    appendOut(`✖  ${err.message}`, "out-error");

    // Highlight error position
    const posMatch = err.message.match(/position (\d+)/i);
    if (posMatch) {
      const pos     = parseInt(posMatch[1], 10);
      const before  = code.substring(Math.max(0, pos - 25), pos);
      const after   = code.substring(pos, pos + 25);
      appendOut(`Near: …${before}▶${after}…`, "out-warn");
    }
    setStatusMsg("Invalid JSON");
    showToast("Invalid JSON — see output", "error");
  }
}

/* ── Format helper ──────────────────────────────── */
function fmt(val) {
  if (val === null)      return "null";
  if (val === undefined) return "undefined";
  if (typeof val === "object") {
    try { return JSON.stringify(val, null, 2); } catch { return String(val); }
  }
  return String(val);
}

/* ── Output helpers ─────────────────────────────── */
function appendOut(text, cls) {
  const div = document.createElement("div");
  div.className = cls;
  div.textContent = text;
  outputEl.appendChild(div);
  outputEl.scrollTop = outputEl.scrollHeight;
}

function clearOutputEl() {
  outputEl.innerHTML = "";
}

/* ================================================================
   11. FORMAT CODE
================================================================ */
function formatCode() {
  const lang = activeTab ? activeTab.lang : "js";
  let code   = editor.value;

  if (lang === "json") {
    try {
      code = JSON.stringify(JSON.parse(code), null, 2);
      showToast("JSON formatted ✔", "success");
    } catch {
      showToast("Invalid JSON — cannot format", "error");
      return;
    }
  } else {
    // Basic: tabs → spaces, trim trailing whitespace
    const spaces = " ".repeat(tabSize);
    code = code
      .split("\n")
      .map((l) => l.replace(/\t/g, spaces).trimEnd())
      .join("\n");
    showToast("Code formatted ✔", "success");
  }

  editor.value = code;
  if (activeTab) activeTab.code = code;
  updateLineNumbers();
  updateStatus();
}

/* ================================================================
   12. EDITOR SETTINGS
================================================================ */
fontSizeInput.addEventListener("input", () => {
  const size = parseInt(fontSizeInput.value, 10);
  if (size >= 10 && size <= 28) {
    editor.style.fontSize        = size + "px";
    lineNumbersEl.style.fontSize = size + "px";
  }
});

tabSizeInput.addEventListener("change", () => {
  tabSize = parseInt(tabSizeInput.value, 10);
  editor.style.tabSize = tabSize;
});

wrapToggle.addEventListener("change", () => {
  editor.classList.toggle("wrapped", wrapToggle.checked);
  // Hide line numbers in wrap mode for simplicity
  lineNumbersEl.style.display = wrapToggle.checked ? "none" : "block";
});

/* ================================================================
   13. SMART EDITOR KEYBOARD HANDLING
================================================================ */
editor.addEventListener("keydown", (e) => {
  const isCtrl = e.ctrlKey || e.metaKey;

  /* Tab key → insert spaces */
  if (e.key === "Tab") {
    e.preventDefault();
    const s   = editor.selectionStart;
    const end = editor.selectionEnd;
    const v   = editor.value;
    const ind = " ".repeat(tabSize);

    if (s === end) {
      // No selection — just insert indent
      editor.value = v.substring(0, s) + ind + v.substring(end);
      editor.selectionStart = editor.selectionEnd = s + tabSize;
    } else {
      // Multi-line indent (Shift+Tab handled separately)
      editor.value = v.substring(0, s) + ind + v.substring(end);
      editor.selectionStart = editor.selectionEnd = s + tabSize;
    }
    updateLineNumbers();
    updateStatus();
    return;
  }

  /* Shift+Tab → un-indent */
  if (e.shiftKey && e.key === "Tab") {
    e.preventDefault();
    const s = editor.selectionStart;
    const v = editor.value;
    const lineStart = v.lastIndexOf("\n", s - 1) + 1;
    if (v.substring(lineStart, lineStart + tabSize) === " ".repeat(tabSize)) {
      editor.value = v.substring(0, lineStart) + v.substring(lineStart + tabSize);
      editor.selectionStart = editor.selectionEnd = Math.max(s - tabSize, lineStart);
      updateLineNumbers();
      updateStatus();
    }
    return;
  }

  /* Ctrl+/ → toggle line comment */
  if (isCtrl && e.key === "/") {
    e.preventDefault();
    const lang   = activeTab ? activeTab.lang : "js";
    const s      = editor.selectionStart;
    const v      = editor.value;
    const lines  = v.split("\n");
    let   count  = 0;
    let   lineIdx = 0;

    for (let i = 0; i < lines.length; i++) {
      count += lines[i].length + 1;
      if (count > s) { lineIdx = i; break; }
    }

    if (lang === "css" || lang === "json") return; // no comment syntax here

    const trimmed = lines[lineIdx].trimStart();
    if (trimmed.startsWith("//")) {
      lines[lineIdx] = lines[lineIdx].replace(/^(\s*)\/\/\s?/, "$1");
    } else {
      lines[lineIdx] = "// " + lines[lineIdx];
    }

    editor.value = lines.join("\n");
    if (activeTab) activeTab.code = editor.value;
    updateLineNumbers();
    updateStatus();
    return;
  }

  /* Auto-close brackets & quotes */
  const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
  if (PAIRS[e.key] && !isCtrl) {
    e.preventDefault();
    const s   = editor.selectionStart;
    const end = editor.selectionEnd;
    const v   = editor.value;
    const sel = v.substring(s, end);
    const closing = PAIRS[e.key];
    editor.value = v.substring(0, s) + e.key + sel + closing + v.substring(end);
    // Place cursor inside brackets
    editor.selectionStart = s + 1;
    editor.selectionEnd   = s + 1 + sel.length;
    if (sel.length === 0) editor.selectionEnd = s + 1;
    updateLineNumbers();
    updateStatus();
    return;
  }

  /* Enter → auto-indent */
  if (e.key === "Enter") {
    const s         = editor.selectionStart;
    const v         = editor.value;
    const lineStart = v.lastIndexOf("\n", s - 1) + 1;
    const line      = v.substring(lineStart, s);
    const indent    = line.match(/^(\s*)/)[1];
    // Extra indent after {, (, [
    const extra     = /[{(\[]$/.test(line.trimEnd()) ? " ".repeat(tabSize) : "";
    // Auto-close } if char after cursor is }
    const after     = v[s];
    const closing   = extra && after === "}" ? "\n" + indent : "";
    if (extra || indent) {
      e.preventDefault();
      const ins = "\n" + indent + extra;
      editor.value = v.substring(0, s) + ins + closing + v.substring(s);
      editor.selectionStart = editor.selectionEnd = s + ins.length;
      updateLineNumbers();
      updateStatus();
    }
  }
});

/* Input event — sync line numbers, status, save */
editor.addEventListener("input", () => {
  updateLineNumbers();
  updateStatus();
  saveCurrent();
});

editor.addEventListener("click",  () => { updateLineNumbers(); updateStatus(); });
editor.addEventListener("keyup",  () => { updateLineNumbers(); updateStatus(); });

/* ================================================================
   14. GLOBAL KEYBOARD SHORTCUTS
================================================================ */
document.addEventListener("keydown", (e) => {
  const isCtrl = e.ctrlKey || e.metaKey;

  if (isCtrl && e.key === "Enter") {
    e.preventDefault();
    runCode();
  }

  if (isCtrl && e.shiftKey && e.key === "F") {
    e.preventDefault();
    formatCode();
  }

  if (isCtrl && e.key === "t") {
    e.preventDefault();
    createTab(langSelect.value);
  }

  if (isCtrl && e.key === "w") {
    e.preventDefault();
    if (activeTab) closeTab(activeTab.id);
  }

  if (isCtrl && e.key === "b") {
    e.preventDefault();
    sidebar.classList.toggle("collapsed");
  }

  if (isCtrl && e.shiftKey && e.key === "C") {
    e.preventDefault();
    copyCode();
  }

  if (isCtrl && e.shiftKey && e.key === "T") {
    e.preventDefault();
    toggleTheme();
  }

  // Close modal with Escape
  if (e.key === "Escape") {
    modalOverlay.classList.remove("open");
  }
});

/* ================================================================
   15. TOOLBAR BUTTON WIRING
================================================================ */
document.getElementById("run-btn").addEventListener("click", runCode);

document.getElementById("format-btn").addEventListener("click", formatCode);

document.getElementById("copy-btn").addEventListener("click", copyCode);

document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("Reset editor to the default template for this language?")) return;
  const lang = activeTab ? activeTab.lang : "js";
  editor.value = DEFAULT_CODE[lang];
  if (activeTab) {
    activeTab.code     = editor.value;
    activeTab.modified = false;
  }
  clearOutputEl();
  updateLineNumbers();
  updateStatus();
  renderTabs();
  showToast("Editor reset to default.", "info");
});

document.getElementById("clear-output-btn").addEventListener("click", clearOutputEl);

document.getElementById("copy-output-btn").addEventListener("click", () => {
  const text = outputEl.innerText;
  if (!text) { showToast("Output is empty.", "error"); return; }
  navigator.clipboard.writeText(text)
    .then(() => showToast("Output copied!", "success"))
    .catch(() => showToast("Copy failed", "error"));
});

document.getElementById("sidebar-toggle").addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});

document.getElementById("shortcuts-btn").addEventListener("click", () => {
  modalOverlay.classList.add("open");
});

document.getElementById("modal-close").addEventListener("click", () => {
  modalOverlay.classList.remove("open");
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove("open");
});

document.getElementById("theme-btn").addEventListener("click", toggleTheme);

/* ================================================================
   16. THEME TOGGLE
================================================================ */
function toggleTheme() {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  document.getElementById("theme-btn").textContent = isLight ? "🌙 Theme" : "☀ Theme";
  showToast(`Switched to ${isLight ? "light" : "dark"} theme`, "info");
}

/* ================================================================
   17. COPY CODE
================================================================ */
function copyCode() {
  const code = editor.value;
  if (!code.trim()) { showToast("Nothing to copy.", "error"); return; }
  navigator.clipboard.writeText(code)
    .then(() => showToast("Code copied to clipboard!", "success"))
    .catch(() => {
      // Fallback
      editor.select();
      document.execCommand("copy");
      showToast("Code copied!", "success");
    });
}

/* ================================================================
   18. RESIZE HANDLE (drag to resize output panel)
================================================================ */
const resizeHandle = document.getElementById("resize-handle");
const outputPanel  = document.getElementById("output-panel");
let isResizing = false;
let startX     = 0;
let startW     = 0;

resizeHandle.addEventListener("mousedown", (e) => {
  isResizing = true;
  startX     = e.clientX;
  startW     = outputPanel.offsetWidth;
  resizeHandle.classList.add("dragging");
  document.body.style.cursor      = "col-resize";
  document.body.style.userSelect  = "none";
});

document.addEventListener("mousemove", (e) => {
  if (!isResizing) return;
  const delta  = startX - e.clientX;
  const newW   = Math.min(Math.max(startW + delta, 180), window.innerWidth * 0.72);
  outputPanel.style.width = newW + "px";
});

document.addEventListener("mouseup", () => {
  if (!isResizing) return;
  isResizing = false;
  resizeHandle.classList.remove("dragging");
  document.body.style.cursor     = "";
  document.body.style.userSelect = "";
});

/* ================================================================
   19. TOAST NOTIFICATION
================================================================ */
function showToast(msg, type = "") {
  toastEl.textContent = msg;
  toastEl.className   = "show " + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.className = "";
  }, 2800);
}

/* ================================================================
   20. INIT — boot the app
================================================================ */
function init() {
  createTab("js");

  // Welcome message in output
  appendOut("Welcome to CodePad 🚀", "out-success");
  appendOut("", "out-log");
  appendOut("▶  Press Ctrl+Enter to run your code", "out-info");
  appendOut("☰  Click 'Snippets' to load starter templates", "out-info");
  appendOut("+   Use Ctrl+T to open a new tab", "out-info");
  appendOut("?   Click '? Shortcuts' for all keyboard shortcuts", "out-info");
}

init();
