"use strict";

const main = document.querySelector("main");
const drafts = new Map();
const progress = { completed: [], last: {} };
let worker;
let stopRun;
let restoringSession = true;
let accountMessage = "";

function applyAccount(profile) {
  drafts.clear();
  progress.completed = profile?.completed ?? [];
  progress.last = {};
  if (profile) {
    try {
      progress.last = JSON.parse(localStorage.getItem("orcky-last-v2/" + profile.user_id)) ?? {};
    } catch { /* Navigation history is optional. */ }
  }
}

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const lessonLink = (course, index) => "#/" + course + "/" + (index + 1);
const lessonKey = (course, index) => course + "/" + index;
const done = (course, index) => progress.completed.includes(lessonKey(course, index));
const countDone = (key, course) => course.lessons.filter((_, i) => done(key, i)).length;

function saveProgress() {
  const user = accountSession.profile;
  if (user) {
    try { localStorage.setItem("orcky-last-v2/" + user.user_id, JSON.stringify(progress.last)); } catch { /* Navigation history is optional. */ }
  }
  refreshTotal();
}

function refreshTotal() {
  let total = 0;
  let complete = 0;
  for (const [key, course] of Object.entries(courses)) {
    total += course.lessons.length;
    complete += countDone(key, course);
  }
  document.querySelector("#global-progress").textContent = complete + " of " + total + " complete";
}

function syntax(code) {
  const parts = code.split(/(#[^\n]*|"[^"\n]*"|'[^'\n]*'|\b(?:print|for|in|def|return|import|if|else|with|assert)\b)/g);
  return parts.map((part, i) => i % 2 ? '<span class="accent">' + escapeHTML(part) + '</span>' : escapeHTML(part)).join("");
}

function catalog() {
  const cards = Object.entries(courses).map(([key, course]) => {
    const complete = countDone(key, course);
    const last = progress.last[key];
    const index = Number.isInteger(last) && course.lessons[last] ? last : 0;
    const label = complete === course.lessons.length ? "Review course" : complete || last !== undefined ? "Continue course" : "Start " + course.title;
    return `<article class="course-card"><span class="course-icon" aria-hidden="true">${course.icon}</span>
      <h3>${course.title}</h3><p>${course.description}</p>
      <span class="metadata">${complete} of ${course.lessons.length} lessons · ${percentage(complete,course.lessons.length)}% complete</span>
      <progress class="meter" value="${complete}" max="${course.lessons.length}" aria-label="${course.title} progress"></progress>
      <div class="actions"><a class="button" href="${lessonLink(key,index)}">${label}</a>
      ${key === "python" ? ["Intermediate","Advanced"].map(level => `<a class="button secondary" href="${lessonLink(key,course.lessons.findIndex(lesson => lesson.level === level && lesson.group === level + " Python"))}">${level} lessons</a>`).join("") : ""}</div></article>`;
  }).join("");
  const welcomeCode = 'topics = ["Python", "Git"]\n\nfor topic in topics:\n    print(f"Learn {topic} with Orcky")';
  main.innerHTML = `<div class="shell"><section class="hero"><div><p class="eyebrow">Developer onboarding</p><h1>Build your coding foundations.</h1>
    <p>Start with your first Python script, then build toward tested applications, databases, and advanced Python. Learn Git alongside your coding practice.</p>
    <a class="button secondary" href="#course-catalog">Browse courses</a></div>
    <div class="terminal"><div class="terminal-top">welcome.py</div><pre><code>${syntax(welcomeCode)}</code></pre></div></section>
    <section class="catalog" id="course-catalog"><h2>Choose a course</h2><div class="courses-grid">${cards}</div></section></div>`;
}

function sidebar(key, course, current) {
  let lastGroup = "";
  return course.lessons.map((lesson, i) => {
    const heading = lastGroup === lesson.group ? "" : "<h3>" + escapeHTML(lesson.group) + "</h3>";
    lastGroup = lesson.group;
    return heading + `<a class="lesson" data-search="${escapeHTML((lesson.title + " " + lesson.group + " " + lesson.summary).toLowerCase())}" href="${lessonLink(key,i)}" ${i === current ? 'aria-current="page"' : ""}><span class="status" aria-hidden="true">${done(key,i) ? "✓" : "○"}</span><span>${escapeHTML(lesson.title)}${done(key,i) ? '<span class="sr-only"> (complete)</span>' : ""}</span></a>`;
  }).join("");
}

function examplePanel(key, lesson) {
  if (key === "git") {
    return `<section class="content-card"><h2>Command walkthrough</h2><p>Use these in the terminal for your assigned repository. Replace any uppercase placeholders first.</p><pre><code>${escapeHTML(lesson.code)}</code></pre><button type="button" class="button secondary" id="copy-code">Copy commands</button><p class="feedback" id="copied" role="status"></p></section>`;
  }
  const task = lesson.challenge;
  const challenge = task ? `<section class="challenge" aria-label="Coding challenge">
    <h3>${escapeHTML(task.title)}</h3><p>${escapeHTML(task.prompt)}</p>
    <div class="actions mode-switch"><button type="button" class="button secondary" id="load-example" aria-pressed="true">Lesson example</button>
      <button type="button" class="button secondary" id="load-challenge" aria-pressed="false">Load challenge</button></div>
    <details><summary>Hint</summary><p>${escapeHTML(task.hint)}</p></details>
    <details><summary>Reference solution</summary><pre><code>${escapeHTML(task.solution)}</code></pre></details></section>` : "";
  return `<section class="content-card play" aria-labelledby="example-title">
    <h2 id="example-title">Try the example</h2>
    <p>${lesson.setup ? escapeHTML(lesson.setup) : "Run or edit the example, trace it line by line, or respond at the terminal when your code calls input()."}</p>
    ${challenge}
    <label for="editor">Python code</label><textarea id="editor" rows="9" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
    <details id="input-area"><summary>Provide input in advance</summary><label for="stdin">One response per line</label><textarea class="stdin" id="stdin" rows="2" spellcheck="false"></textarea></details>
    <div class="actions"><button type="button" class="button" id="run">Run Python</button>
      <button type="button" class="button secondary" id="trace">Trace execution</button>
      ${task ? '<button type="button" class="button secondary" id="check-code">Run checks</button>' : ''}
      <button type="button" class="button secondary" id="reset">Reset code</button><button type="button" class="button secondary" id="stop" hidden>Stop</button></div>
    <details id="example-result"><summary>Expected result for the original example</summary><pre>${escapeHTML(lesson.expected || "This example finishes without printing anything.")}</pre></details>
    <p class="terminal-status" id="run-state" role="status">The first run downloads Python.</p>
    <div class="terminal lesson-terminal"><div class="terminal-top">Python output</div><pre class="output" id="output" tabindex="0" aria-live="polite"></pre>
      <form class="terminal-input" id="live-input-form" hidden><label id="live-input-label" for="live-input">Response</label><div class="input-row">
        <input type="text" id="live-input" autocomplete="off" spellcheck="false"><button type="submit" class="button">Send input</button></div></form></div>
    <ol id="test-results" class="test-results" aria-live="polite"></ol>
    <section id="trace-panel" class="trace-panel" aria-label="Execution trace" hidden>
      <h3>Execution trace</h3><p>Local values are shown just before the highlighted line executes.</p>
      <div class="actions"><button class="button secondary" id="trace-prev" type="button">Previous step</button><button class="button secondary" id="trace-next" type="button">Next step</button></div>
      <p id="trace-step" aria-live="polite"></p><pre id="trace-line"></pre><pre id="trace-values"></pre></section>
    <p class="metadata">Each run uses temporary files. When you send a response, the browser replays the script with all responses so far.</p>
    </section>`;
}

function renderLesson(key, course, index) {
  const lesson = course.lessons[index];
  const complete = countDone(key, course);
  const id = lessonKey(key, index);
  progress.last[key] = index;
  saveProgress();
  const exercises = lesson.practice.map(item => {
    const pieces = item.split(" — ");
    return "<li>" + (pieces.length > 1 ? "<strong>" + escapeHTML(pieces.shift()) + "</strong>" : "") + escapeHTML(pieces.join(" — ")) + "</li>";
  }).join("");
  const [question, choices, answer, explanation] = lesson.quiz;
  main.innerHTML = `<div class="shell workspace">
    <button class="mobile-syllabus button secondary" id="show-chapters" type="button" aria-expanded="false" aria-controls="syllabus">Show chapters</button>
    <aside class="syllabus" id="syllabus" aria-label="Course chapters"><a href="#">All courses</a><h2>${course.title}</h2>
    <span class="metadata" id="course-progress">${complete} of ${course.lessons.length} complete</span>
    <progress class="meter" id="course-meter" value="${complete}" max="${course.lessons.length}" aria-label="Course progress"></progress>
    <label for="chapter-filter" class="sr-only">Search lessons</label>
    <input type="search" id="chapter-filter" class="chapter-filter" placeholder="Search lessons">
    <nav id="chapters" aria-label="Lessons">${sidebar(key,course,index)}</nav>
    <p id="chapter-empty" class="metadata" hidden>No matching lessons.</p></aside>
    <article>
    <div class="lesson-head"><p class="eyebrow">${course.label}${lesson.level ? " / " + escapeHTML(lesson.level) : ""} / Lesson ${index + 1} of ${course.lessons.length}</p><h1>${escapeHTML(lesson.title)}</h1><p>${escapeHTML(lesson.summary)}</p></div>
    <section class="content-card"><h2>Learn the concept</h2>${lesson.body.map(paragraph => "<p>" + escapeHTML(paragraph) + "</p>").join("")}</section>
    ${examplePanel(key,lesson)}
    <section class="content-card practice"><h2>Practise what you learned</h2><p>${key === "python" ? "Work through the prompts in order. Predict the result, then run your code and compare." : "Use your assigned training repository for these steps."}</p><ol>${exercises}</ol></section>
    <section class="content-card quiz"><h2>Knowledge check</h2><form id="quiz"><fieldset><legend>${escapeHTML(question)}</legend>
      ${choices.map((choice,i) => `<label class="choice"><input type="radio" name="answer" value="${i}"><span>${escapeHTML(choice)}</span></label>`).join("")}</fieldset>
      <button class="button secondary" type="submit">Check answer</button><p class="feedback" id="feedback" role="status"></p></form></section>
    <div class="lesson-nav">${index > 0 ? `<a class="button secondary" href="${lessonLink(key,index-1)}">Previous lesson</a>` : '<a class="button secondary" href="#">All courses</a>'}
    <button class="button" type="button" id="complete" aria-pressed="${done(key,index)}">${done(key,index) ? "Completed" : "Mark complete"}</button>
    ${index + 1 < course.lessons.length ? `<a class="button secondary" href="${lessonLink(key,index+1)}">Next lesson</a>` : '<a class="button secondary" href="#">Back to courses</a>'}</div>
    <p id="progress-status" role="status"></p></article></div>`;
  const search = document.querySelector("#chapter-filter");
  const noMatch = document.querySelector("#chapter-empty");
  function filterChapters() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    let section;
    let sectionMatches = 0;
    for (const child of document.querySelector("#chapters").children) {
      if (child.tagName === "H3") {
        if (section) section.hidden = sectionMatches === 0;
        section = child;
        sectionMatches = 0;
      } else {
        child.hidden = !child.dataset.search.includes(query);
        if (!child.hidden) { visible++; sectionMatches++; }
      }
    }
    if (section) section.hidden = sectionMatches === 0;
    noMatch.hidden = visible > 0;
  }
  search.addEventListener("input", filterChapters);
  document.querySelector("#show-chapters").addEventListener("click", event => {
    const open = event.currentTarget.getAttribute("aria-expanded") === "true";
    event.currentTarget.setAttribute("aria-expanded", String(!open));
    event.currentTarget.textContent = open ? "Show chapters" : "Hide chapters";
    document.querySelector("#syllabus").dataset.open = String(!open);
  });
  document.querySelector("#quiz").addEventListener("submit", event => {
    event.preventDefault();
    const selected = new FormData(event.currentTarget).get("answer");
    document.querySelector("#feedback").textContent = selected === null ? "Choose an answer first."
      : Number(selected) === answer ? "Correct. " + explanation : "Try again. Think about the example in this lesson.";
  });
  document.querySelector("#complete").addEventListener("click", async event => {
    const button = event.currentTarget;
    const status = document.querySelector("#progress-status");
    const user = accountSession.profile;
    const next = !done(key,index);
    button.disabled = true;
    status.textContent = "Saving progress…";
    try {
      await accountSession.setCompleted(key,index,next);
    } catch (error) {
      status.textContent = error.message;
      button.disabled = false;
      return;
    }
    if (accountSession.profile?.user_id !== user.user_id) return;
    if (next && !done(key,index)) progress.completed.push(id);
    if (!next) progress.completed = progress.completed.filter(value => value !== id);
    refreshTotal();
    if (!button.isConnected) {
      route();
      return;
    }
    button.disabled = false;
    status.textContent = "Progress saved.";
    button.textContent = done(key,index) ? "Completed" : "Mark complete";
    button.setAttribute("aria-pressed", String(done(key,index)));
    const count = countDone(key,course);
    document.querySelector("#course-progress").textContent = count + " of " + course.lessons.length + " complete";
    document.querySelector("#course-meter").value = count;
    document.querySelector("#chapters").innerHTML = sidebar(key,course,index);
    filterChapters();
  });
  if (key === "python") bindEditor(lesson,id);
  else document.querySelector("#copy-code").addEventListener("click", async () => {
    const feedback = document.querySelector("#copied");
    try {
      await navigator.clipboard.writeText(lesson.code);
      feedback.textContent = "Commands copied.";
    } catch {
      feedback.textContent = "Clipboard access is unavailable. Select the commands to copy them.";
    }
  });
}

function bindEditor(lesson, id) {
  const get = name => document.getElementById(name);
  const editor = get("editor");
  const input = get("stdin");
  const output = get("output");
  const status = get("run-state");
  const run = get("run");
  const stop = get("stop");
  const check = get("check-code");
  const reset = get("reset");
  const trace = get("trace");
  const inputForm = get("live-input-form");
  const liveInput = get("live-input");
  const tracePanel = get("trace-panel");
  const tracePrev = get("trace-prev");
  const traceNext = get("trace-next");
  const traceStep = get("trace-step");
  const traceValues = get("trace-values");
  const traceLine = get("trace-line");
  const testPanel = get("test-results");
  const exampleMode = get("load-example");
  const challengeMode = get("load-challenge");
  let mode = "example";
  let session;
  let timer;
  let frames = [];
  let frameIndex = 0;
  let sourceLines = [];
  const draftKey = () => "orcky-editor-v3/" + accountSession.profile.user_id + "/" + id + "/" + mode;
  const original = () => mode === "example" ? { code: lesson.code, input: lesson.input } : {
    code: lesson.challenge.starter, input: ""
  };

  function remember() {
    const value = { code: editor.value, input: input.value };
    const key = draftKey();
    drafts.set(key, value);
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Keep the in-page draft. */ }
  }

  function restore() {
    let saved = drafts.get(draftKey());
    if (!saved) {
      try { saved = JSON.parse(localStorage.getItem(draftKey())); } catch { /* Use lesson defaults. */ }
    }
    editor.value = typeof saved?.code === "string" ? saved.code : original().code;
    input.value = typeof saved?.input === "string" ? saved.input : original().input;
    get("input-area").open = Boolean(input.value);
  }

  function controls(state) {
    const busy = state !== "idle";
    run.disabled = busy;
    trace.disabled = busy;
    if (check) check.disabled = busy || mode !== "challenge";
    editor.readOnly = busy;
    input.readOnly = busy;
    stop.hidden = !busy;
    inputForm.hidden = state !== "input";
  }

  function showFrame() {
    const frame = frames[frameIndex];
    tracePanel.hidden = !frame;
    if (!frame) return;
    tracePrev.disabled = frameIndex === 0;
    traceNext.disabled = frameIndex === frames.length - 1;
    traceStep.textContent = "Step " + (frameIndex + 1) + " of " + frames.length + " · Line " + frame.line + " · " + (frame.scope === "<module>" ? "Main script" : frame.scope);
    traceLine.textContent = sourceLines[frame.line - 1] ?? "";
    traceValues.textContent = Object.entries(frame.values).map(([name, value]) => name + " = " + value).join("\n") || "No tracked local variables yet.";
  }

  function finish(message, terminate = false) {
    clearTimeout(timer);
    if (terminate && worker) {
      worker.terminate();
      worker = null;
    }
    stopRun = null;
    session = null;
    controls("idle");
    status.textContent = message;
  }

  function switchMode(next) {
    if (next === mode) return;
    remember();
    if (stopRun) stopRun();
    mode = next;
    exampleMode.setAttribute("aria-pressed", String(mode === "example"));
    challengeMode.setAttribute("aria-pressed", String(mode === "challenge"));
    get("example-result").hidden = mode !== "example";
    restore();
    frames = [];
    showFrame();
    testPanel.replaceChildren();
    controls("idle");
    status.textContent = mode === "challenge" ? "Challenge starter loaded. Write your solution and run the checks." : "Lesson example loaded.";
    output.textContent = "";
  }

  function send(config) {
    clearTimeout(timer);
    controls("running");
    status.textContent = worker ? "Running…" : "Loading Python…";
    try {
      worker ??= new Worker("python-worker.js", { type: "module" });
      worker.onmessage = ({data}) => receive(data);
      worker.onerror = () => finish("Python could not load. Check your connection and try again.", true);
      timer = setTimeout(() => finish("Python took too long to respond. Check your connection and retry.", true),45000);
      worker.postMessage(config);
    } catch {
      finish("This browser could not start Python. Open the app in a current browser or run the example locally.",true);
    }
  }

  function runCase() {
    const item = lesson.challenge.cases[session.caseIndex];
    send({code:session.code,responses:item.responses,assertions:item.assertions,echo:false,trace:false});
  }

  function receive(data) {
    if (!session) return;
    clearTimeout(timer);
    if (data.type === "running") {
      status.textContent = session.kind === "check"
        ? "Checking case " + (session.caseIndex + 1) + " of " + lesson.challenge.cases.length + "…"
        : "Running…";
      timer = setTimeout(() => finish("Stopped after 8 seconds of execution. Check for a loop that never ends.", true),8000);
      return;
    }
    if (session.kind === "check") {
      const item = lesson.challenge.cases[session.caseIndex];
      const matches = item.expected === null || data.text.trimEnd() === item.expected.trimEnd();
      const pass = data.type === "result" && data.ok && matches;
      const row = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = (pass ? "Passed · " : "Needs work · ") + item.label;
      row.append(label);
      if (!pass) {
        const details = document.createElement("pre");
        details.textContent = (data.type === "input" ? "The program requested more input than the case provided.\n" : "")
          + (item.expected === null ? "" : "Expected output:\n" + item.expected + "\n\n")
          + "Actual output:\n" + (data.text || "(no output)");
        row.append(details);
      } else session.passed++;
      testPanel.append(row);
      session.caseIndex++;
      if (session.caseIndex < lesson.challenge.cases.length) runCase();
      else finish(session.passed + " of " + lesson.challenge.cases.length + " checks passed.");
      return;
    }

    output.textContent = data.text || (data.type === "input" ? "" : "Finished with no printed output.");
    if (data.type === "input") {
      controls("input");
      status.textContent = "Waiting for input " + data.number + ".";
      get("live-input-label").textContent = "Response " + data.number;
      liveInput.value = "";
      liveInput.focus();
      return;
    }
    sourceLines = session.code.split("\n");
    frames = data.trace || [];
    frameIndex = 0;
    showFrame();
    finish(data.ok ? "Finished." : "Python reported an error. Read the output and try again.");
  }

  function start(kind) {
    if (session || !editor.value.trim()) {
      if (!session) status.textContent = "Enter Python code before running.";
      return;
    }
    remember();
    frames = [];
    showFrame();
    testPanel.replaceChildren();
    output.textContent = "";
    const responses = input.value === "" ? [] : input.value.replace(/\r\n/g, "\n").split("\n");
    session = {kind,code:editor.value,responses,caseIndex:0,passed:0};
    stopRun = (message = "Execution stopped.") => finish(message,true);
    if (kind === "check") runCase();
    else send({code:session.code,responses:session.responses,echo:true,trace:kind === "trace"});
  }

  inputForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!session || inputForm.hidden) return;
    session.responses.push(liveInput.value);
    send({code:session.code,responses:session.responses,echo:true,trace:session.kind === "trace"});
  });
  editor.addEventListener("input",remember);
  input.addEventListener("input",remember);
  reset.addEventListener("click", () => {
    if (stopRun) stopRun();
    editor.value = original().code;
    input.value = original().input;
    remember();
    frames = [];
    showFrame();
    testPanel.replaceChildren();
    output.textContent = "";
    status.textContent = "Starter code restored.";
  });
  stop.addEventListener("click", () => stopRun?.());
  run.addEventListener("click", () => start("run"));
  trace.addEventListener("click", () => start("trace"));
  check?.addEventListener("click", () => start("check"));
  tracePrev.addEventListener("click", () => { frameIndex--; showFrame(); });
  traceNext.addEventListener("click", () => { frameIndex++; showFrame(); });
  exampleMode?.addEventListener("click", () => switchMode("example"));
  challengeMode?.addEventListener("click", () => {
    switchMode("challenge");
    editor.focus();
  });
  restore();
  controls("idle");
}

function percentage(count,total) {
  return Math.round(count * 10000 / total) / 100;
}

function renderSignIn() {
  const notice = restoringSession ? "Checking your session…" : !accountSession.configured
    ? "Account access is unavailable until the site administrator configures Supabase." : accountMessage;
  main.innerHTML = `<section class="shell account-page"><div class="content-card sign-in">
    <h1>Sign in to Orcky-Courses</h1>
    <p>Use the email and password supplied by your course administrator.</p>
    <form id="sign-in-form" ${restoringSession || !accountSession.configured ? "hidden" : ""}>
      <label for="sign-in-email">Email</label><input id="sign-in-email" name="email" type="email" autocomplete="username" required>
      <label for="sign-in-password">Password</label><input id="sign-in-password" name="password" type="password" autocomplete="current-password" required>
      <button type="submit" class="button">Sign in</button>
    </form><p id="account-message" role="status">${escapeHTML(notice)}</p>
    </div></section>`;
  document.querySelector("#sign-in-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const status = document.querySelector("#account-message");
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Signing in…";
    try {
      applyAccount(await accountSession.signIn(String(values.get("email")).trim(), String(values.get("password"))));
      accountMessage = "";
      route(true);
    } catch (error) {
      status.textContent = error.message;
      button.disabled = false;
    }
  });
}

function courseMeter(label, count, total) {
  return `<progress class="meter" value="${count}" max="${total}" aria-label="${escapeHTML(label)}"></progress><span>${count} of ${total} lessons · <strong>${percentage(count,total)}%</strong></span>`;
}

function renderProgress() {
  main.innerHTML = `<section class="shell account-page"><h1>My progress</h1>
    <p>${escapeHTML(accountSession.profile.email)}</p>
    <div class="courses-grid">${Object.entries(courses).map(([key,course]) => {
      const count = countDone(key,course);
      const next = course.lessons.findIndex((_, i) => !done(key,i));
      return `<article class="course-card"><h2>${escapeHTML(course.title)}</h2>
        ${courseMeter(course.title,count,course.lessons.length)}
        <div class="actions"><a class="button" href="${lessonLink(key,Math.max(0,next))}">${next < 0 ? "Review course" : "Next incomplete lesson"}</a></div></article>`;
    }).join("")}</div></section>`;
}

function renderAdmin() {
  if (!accountSession.profile.is_admin) {
    main.innerHTML = '<section class="shell account-page"><h1>Admin access required</h1><a href="#/progress">Go to my progress</a></section>';
    return;
  }

  main.innerHTML = `<section class="shell account-page"><h1>Learner progress</h1>
    <p>Percentages reflect lessons marked complete in each course.</p>
    <div class="actions"><button id="refresh-report" class="button secondary">Refresh progress</button></div>
    <p id="report-status" role="status"></p><div id="report-table" class="report-table"></div></section>`;
  const status = document.querySelector("#report-status");
  const table = document.querySelector("#report-table");
  const button = document.querySelector("#refresh-report");
  async function refresh() {
    status.textContent = "Loading progress…";
    button.disabled = true;
    try {
      const report = await accountSession.loadReport();
      const users = Object.entries(report.users).sort(([a],[b]) => a.localeCompare(b));
      table.innerHTML = users.length ? `<table><caption>Completion by learner and course</caption>
        <thead><tr><th scope="col">Learner email</th>${Object.values(courses).map(course => `<th scope="col">${escapeHTML(course.title)}</th>`).join("")}</tr></thead>
        <tbody>${users.map(([email, enrolled]) => `<tr><th scope="row">${escapeHTML(email)}</th>
          ${Object.entries(courses).map(([key,course]) => enrolled[key]
            ? `<td>${courseMeter(email + " / " + course.title, Number(enrolled[key].completed), Number(enrolled[key].total))}</td>`
            : "<td>Unavailable</td>").join("")}</tr>`).join("")}</tbody></table>` : "";
      status.textContent = users.length ? users.length + " enrolled accounts. Updated " + new Date(report.updated_at).toLocaleString() + "." : "No learner records yet.";
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }
  button.addEventListener("click",refresh);
  refresh();
}

function route(focus = false) {
  const user = accountSession.profile;
  document.querySelector("#progress-link").hidden = !user;
  document.querySelector("#admin-link").hidden = !user?.is_admin;
  document.querySelector("#sign-out").hidden = !user;
  if (!user) {
    if (stopRun) stopRun();
    worker?.terminate();
    worker = null;
    document.querySelector("#global-progress").textContent = "";
    renderSignIn();
    return;
  }
  if (location.hash === "#course-catalog" && document.querySelector("#course-catalog")) {
    document.querySelector("#course-catalog").scrollIntoView();
    return;
  }
  if (stopRun) stopRun();
  if (worker) {
    worker.terminate();
    worker = null;
  }
  const [, key, value] = location.hash.split("/");
  const index = Number(value) - 1;
  const course = Object.hasOwn(courses,key) ? courses[key] : null;
  refreshTotal();
  if (key === "progress") {
    document.title = "My progress | Orcky-Courses";
    renderProgress();
  } else if (key === "admin") {
    document.title = "Learner progress | Orcky-Courses";
    renderAdmin();
  } else if (course && Number.isInteger(index) && course.lessons[index]) {
    document.title = course.lessons[index].title + " | Orcky-Courses";
    renderLesson(key,course,index);
  } else {
    document.title = "Orcky-Courses";
    catalog();
  }
  if (location.hash === "#course-catalog") document.querySelector("#course-catalog")?.scrollIntoView();
  else window.scrollTo(0,0);
  if (focus) main.focus({preventScroll:true});
}

document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
document.querySelector("#sign-out").addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  try {
    await accountSession.signOut();
    applyAccount(null);
    accountMessage = "Signed out.";
    route(true);
  } catch (error) {
    window.alert(error.message);
  } finally {
    button.disabled = false;
  }
});

window.addEventListener("hashchange", () => route(true));
route();
accountSession.restore().then(applyAccount).catch(error => {
  accountMessage = error.message;
}).finally(() => {
  restoringSession = false;
  route();
});
