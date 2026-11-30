/* The Quiz: event first, then the accounts tied to that event. */
const KEY = "bte-quiz-attempts";
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function keyOf(entry) { return entry ? entry[0] + "|" + entry[1] : "none"; }
function entryHtml(entry) {
    if (!entry) return "<span>No adjusting entry needed</span>";
    return '<span class="opt-line"><b>Debit</b> ' + entry[0] + '</span><span class="opt-line"><b>Credit</b> ' + entry[1] + "</span>";
}

/* The account choices for one event: its own entry, the same accounts reversed,
   and the entries that the other stories would need. */
function accountChoices(q, ev) {
    const list = [ev.entry];
    if (ev.entry) list.push([ev.entry[1], ev.entry[0]]);
    q.events.forEach(function (o) { if (o !== ev) list.push(o.entry); });
    if (ev.entry) list.push(null);
    const seen = {}, out = [];
    list.forEach(function (e) { const k = keyOf(e); if (!seen[k] && out.length < 4) { seen[k] = 1; out.push(e); } });
    return shuffle(out);
}

const run = document.getElementById("quiz-run");
let quizNo = 1, order = [], qi = 0, answers = [], picked = null, eventOrder = [], startedAt = 0;
function clock(secs) { if (secs == null) return "—"; const m = Math.floor(secs / 60), s2 = secs % 60; return m + ":" + (s2 < 10 ? "0" : "") + s2; }

function start(n) {
    if (n) quizNo = n;
    order = shuffle(QUIZZES[quizNo - 1]); qi = 0; answers = []; startedAt = Date.now();
    document.getElementById("quiz-start").hidden = true;
    run.hidden = false;
    showQuestion();
}

function showQuestion() {
    const q = order[qi];
    picked = null;
    eventOrder = shuffle(q.events);
    run.innerHTML =
        '<div class="card quiz-card">' +
        '<p class="score-line">Situation ' + (qi + 1) + " of " + order.length + "</p>" +
        '<blockquote>' + q.prompt + "</blockquote>" +
        '<p class="year-note">' + YEAR_NOTE + "</p>" +
        '<h3 class="sub">Step 1 &middot; What actually happened?</h3>' +
        '<div class="options events">' + eventOrder.map(function (e, i) {
            return '<button type="button" class="option ev" data-i="' + i + '">' + e.text + "</button>"; }).join("") + "</div>" +
        '<div id="acct-step"></div><div id="feedback"></div></div>';
    run.querySelectorAll(".ev").forEach(function (b) { b.addEventListener("click", function () { pickEvent(+b.dataset.i); }); });
}

function pickEvent(i) {
    picked = eventOrder[i];
    run.querySelectorAll(".ev").forEach(function (b) { b.classList.toggle("chosen", +b.dataset.i === i); });
    const choices = accountChoices(order[qi], picked);
    const step = document.getElementById("acct-step");
    step.innerHTML = '<h3 class="sub">Step 2 &middot; Which accounts does that story change?</h3>' +
        '<p class="small-note">These choices come from the event you picked. Change your event above if you want a different story.</p>' +
        '<div class="options accts">' + choices.map(function (c, k) {
            return '<button type="button" class="option acct" data-k="' + k + '">' + entryHtml(c) + "</button>"; }).join("") + "</div>";
    step.querySelectorAll(".acct").forEach(function (b) { b.addEventListener("click", function () { submit(choices[+b.dataset.k], b); }); });
}

function submit(chosenEntry, btn) {
    const q = order[qi];
    const right = q.events.find(function (e) { return e.correct; });
    const eventOk = picked === right;
    const acctOk = keyOf(chosenEntry) === keyOf(right.entry);
    const full = eventOk && acctOk;
    answers.push({ id: q.id, eventOk: eventOk, full: full, event: picked.text, entry: chosenEntry });

    run.querySelectorAll(".option").forEach(function (b) { b.disabled = true; });
    run.querySelectorAll(".ev").forEach(function (b) {
        const e = eventOrder[+b.dataset.i];
        if (e === right) b.classList.add("right"); else if (e === picked) b.classList.add("wrong");
    });
    btn.classList.add(full ? "right" : "wrong");

    let verdict;
    if (full) verdict = "<strong>Both right.</strong> You read the story correctly, and the accounts followed from it.";
    else if (eventOk) verdict = "<strong>Right story, wrong accounts.</strong> You saw what happened. Now connect it: what does the company own or owe because of it?";
    else if (keyOf(chosenEntry) === keyOf(picked.entry)) verdict = "<strong>Wrong story.</strong> Your accounts do match the story you picked, but that isn't what happened. This is the gap the quiz is built to catch: the accounts depend on reading the event correctly.";
    else verdict = "<strong>Wrong story.</strong> Start from what actually happened, then ask which clock (cash or work/use) moved first.";

    document.getElementById("feedback").innerHTML =
        '<div class="plain quiz-feedback ' + (full ? "good" : "bad") + '">' + verdict +
        '<p><b>What happened:</b> ' + right.text + "</p>" +
        '<p><b>The entry:</b> ' + (right.entry ? "Debit " + right.entry[0] + ", Credit " + right.entry[1] : "No adjusting entry needed") + "</p>" +
        (pairOf(right.entry) ? '<p class="pair-badge"><b>' + pairOf(right.entry).text + "</b> " + pairOf(right.entry).how + "</p>" : "") +
        "<p>" + q.explain + "</p></div>" +
        '<div class="row"><button type="button" id="next" style="margin-left:auto">' + (qi + 1 < order.length ? "Next situation &rarr;" : "See my score &rarr;") + "</button></div>";
    document.getElementById("next").addEventListener("click", function () {
        qi++;
        if (qi < order.length) { showQuestion(); run.scrollIntoView({ behavior: "smooth" }); } else finish();
    });
}

function finish() {
    const full = answers.filter(function (a) { return a.full; }).length;
    const ev = answers.filter(function (a) { return a.eventOk; }).length;
    const secs = Math.round((Date.now() - startedAt) / 1000);
    const attempts = load();
    attempts.push({ quiz: quizNo, when: new Date().toISOString(), secs: secs, full: full, events: ev, total: answers.length,
        missed: answers.filter(function (a) { return !a.full; }).map(function (a) { return a.id; }), details: answers });
    save(attempts);
    const missed = answers.filter(function (a) { return !a.full; }).map(function (a) { return order.find(function (q) { return q.id === a.id; }); });
    run.innerHTML = '<div class="card">' +
        '<p class="score-line">Practice quiz ' + quizNo + " &middot; attempt saved</p>" +
        '<h3>' + full + " of " + answers.length + " fully right</h3>" +
        "<p>You read the business event correctly on <strong>" + ev + " of " + answers.length + "</strong> situations, in <strong>" + clock(secs) + "</strong> (minutes:seconds).</p>" +
        (missed.length ? '<h3 class="sub">Worth another look</h3><ul class="notice-list">' + missed.map(function (q) {
            return "<li>" + q.prompt + "<br><small>" + q.explain + "</small></li>"; }).join("") + "</ul>" : "<p>No misses this time.</p>") +
        '<div class="row"><button type="button" id="again">Retake quiz ' + quizNo + ' (new order)</button><button type="button" class="ghost" id="pick-other">Pick another quiz</button>' +
        '<a class="ghost-link" href="stories.html" style="margin-left:auto">Review the Stories &rarr;</a></div></div>';
    document.getElementById("again").addEventListener("click", function () { start(quizNo); });
    document.getElementById("pick-other").addEventListener("click", showPicker);
}

let resultsFilter = 0;   // 0 = all quizzes, 1-4 = one practice quiz

function findQ(id) {
    for (let i = 0; i < QUIZZES.length; i++) {
        const q = QUIZZES[i].find(function (x) { return x.id === id; });
        if (q) return q;
    }
    return null;
}
function entryText(e) { return e ? "Debit " + e[0] + ", Credit " + e[1] : "No adjusting entry needed"; }
function topicOf(q) {
    const right = q.events.find(function (e) { return e.correct; });
    const pr = pairOf(right.entry);
    return pr ? pr.text : "No adjustment needed";
}

/* Which kinds of adjustment you miss most, across the attempts being shown. */
function weakSpots(list) {
    const tally = {};
    list.forEach(function (a) {
        const qs = a.details ? a.details.map(function (d) { return { id: d.id, ok: d.full }; })
                             : QUIZZES[(a.quiz || 1) - 1].map(function (q) { return { id: q.id, ok: (a.missed || []).indexOf(q.id) < 0 }; });
        qs.forEach(function (d) {
            const q = findQ(d.id); if (!q) return;
            const t = topicOf(q);
            tally[t] = tally[t] || { seen: 0, missed: 0 };
            tally[t].seen++; if (!d.ok) tally[t].missed++;
        });
    });
    const rows = Object.keys(tally).map(function (t) { return { t: t, seen: tally[t].seen, missed: tally[t].missed }; })
        .sort(function (x, y) { return (y.missed / y.seen) - (x.missed / x.seen) || y.missed - x.missed; });
    if (!rows.length) return "";
    return '<h3 class="sub">Weak spots</h3><p class="small-note">Every situation is one of the four pairs from the Timeline (or needs no adjustment). This counts how often you missed each kind.</p>' +
        '<div class="weak-list">' + rows.map(function (r) {
            const pct = Math.round(r.missed / r.seen * 100);
            return '<div class="weak-row' + (r.missed ? "" : " clean") + '"><span class="weak-name">' + r.t + '</span>' +
                '<div class="bar-track"><div class="bar-fill is" style="width:' + pct + '%"></div></div>' +
                '<span class="weak-val">missed ' + r.missed + " of " + r.seen + "</span></div>";
        }).join("") + "</div>" +
        '<p class="small-note">Review a weak pair on the <a href="timeline.html#explore">Timeline</a>, then retake a quiz.</p>';
}

function reviewHtml(a, n) {
    const qz = QUIZZES[(a.quiz || 1) - 1];
    let html = '<div class="card review-card" id="review"><div class="row"><h3 style="margin:0">Attempt ' + n + " &middot; Practice quiz " + (a.quiz || 1) + "</h3>" +
        '<button type="button" class="ghost" id="close-review" style="margin-left:auto">Close</button></div>' +
        '<p class="small-note">' + a.full + " / " + a.total + " fully right &middot; event right " + a.events + " / " + a.total + " &middot; time " + clock(a.secs) + "</p>";
    if (a.details) {
        html += a.details.map(function (d, i) {
            const q = findQ(d.id); if (!q) return "";
            const right = q.events.find(function (e) { return e.correct; });
            const status = d.full ? "Both right" : (d.eventOk ? "Right story, wrong accounts" : "Wrong story");
            return '<div class="rv-item ' + (d.full ? "good" : "bad") + '">' +
                '<div class="rv-head"><span class="rv-num">' + (i + 1) + '</span><span class="rv-status">' + status + '</span><span class="rv-topic">' + topicOf(q) + "</span></div>" +
                "<p>" + q.prompt + "</p>" +
                (d.full ? "" :
                    '<p><b>You picked:</b> ' + d.event + "<br><b>Your accounts:</b> " + entryText(d.entry) + "</p>" +
                    '<p><b>What happened:</b> ' + right.text + "<br><b>The entry:</b> " + entryText(right.entry) + "</p>" +
                    '<p class="small-note">' + q.explain + "</p>") +
                "</div>";
        }).join("");
    } else {
        const missed = (a.missed || []).map(findQ).filter(Boolean);
        html += '<p class="small-note">This attempt was taken before answer-by-answer review was added, so only the situations you missed were saved, not what you picked.</p>' +
            (missed.length ? missed.map(function (q) {
                const right = q.events.find(function (e) { return e.correct; });
                return '<div class="rv-item bad"><div class="rv-head"><span class="rv-status">Missed</span><span class="rv-topic">' + topicOf(q) + "</span></div>" +
                    "<p>" + q.prompt + "</p><p><b>What happened:</b> " + right.text + "<br><b>The entry:</b> " + entryText(right.entry) + "</p>" +
                    '<p class="small-note">' + q.explain + "</p></div>";
            }).join("") : "<p>No misses on this attempt.</p>");
    }
    return html + "</div>";
}

function showResults() {
    const all = load();
    const view = document.getElementById("results-view");
    if (!all.length) { view.innerHTML = '<div class="card"><p>No attempts yet. Take the quiz and your scores will show up here.</p></div>'; return; }
    const shown = all.map(function (a, i) { return { a: a, n: i + 1 }; })
        .filter(function (x) { return !resultsFilter || (x.a.quiz || 1) === resultsFilter; });
    const filters = '<div class="chips result-filter">' + [0, 1, 2, 3, 4].map(function (n) {
        const count = n ? all.filter(function (a) { return (a.quiz || 1) === n; }).length : all.length;
        return '<button type="button" class="chip-btn' + (resultsFilter === n ? " on" : "") + '" data-f="' + n + '">' +
            (n ? "Quiz " + n : "All quizzes") + " (" + count + ")</button>";
    }).join("") + "</div>";
    view.innerHTML = '<div class="card"><h3>My attempts</h3>' + filters +
        (shown.length ?
        '<table class="entry results"><thead><tr><th>#</th><th>Quiz</th><th>Date</th><th>Fully right</th><th>Event right</th><th>Time</th><th></th></tr></thead><tbody>' +
        shown.map(function (x) {
            const a = x.a, d = new Date(a.when);
            return "<tr><td>" + x.n + "</td><td>" + (a.quiz || 1) + "</td><td>" + d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) +
                "</td><td>" + a.full + " / " + a.total + "</td><td>" + a.events + " / " + a.total + "</td><td>" + clock(a.secs) +
                '</td><td><button type="button" class="ghost review-btn" data-n="' + x.n + '">Review</button></td></tr>';
        }).join("") + "</tbody></table>" + weakSpots(shown.map(function (x) { return x.a; }))
        : "<p>No attempts on this quiz yet.</p>") +
        '<p class="small-note">Saved only in this browser. Useful for the "Did it work?" section: compare your first attempt with later ones. Time runs from Start to your last answer (minutes:seconds).</p>' +
        '<button type="button" class="ghost" id="clear">Clear my results</button></div><div id="review-slot"></div>';
    view.querySelectorAll(".result-filter .chip-btn").forEach(function (b) {
        b.addEventListener("click", function () { resultsFilter = +b.dataset.f; showResults(); });
    });
    view.querySelectorAll(".review-btn").forEach(function (b) {
        b.addEventListener("click", function () {
            const n = +b.dataset.n;
            document.getElementById("review-slot").innerHTML = reviewHtml(all[n - 1], n);
            document.getElementById("close-review").addEventListener("click", function () { document.getElementById("review-slot").innerHTML = ""; });
            document.getElementById("review").scrollIntoView({ behavior: "smooth" });
        });
    });
    document.getElementById("clear").addEventListener("click", function () {
        if (window.confirm("Delete all saved quiz attempts?")) { save([]); showResults(); }
    });
}

function tab(which) {
    document.getElementById("tab-quiz").classList.toggle("on", which === "quiz");
    document.getElementById("tab-results").classList.toggle("on", which === "results");
    document.getElementById("quiz-view").hidden = which !== "quiz";
    document.getElementById("results-view").hidden = which !== "results";
    if (which === "results") showResults(); else if (run.hidden) showPicker();
}

function showPicker() {
    const attempts = load();
    run.hidden = true; run.innerHTML = "";
    document.getElementById("quiz-start").hidden = false;
    document.getElementById("quiz-picks").innerHTML = QUIZZES.map(function (qz, i) {
        const n = i + 1;
        const mine = attempts.filter(function (a) { return (a.quiz || 1) === n; });
        const best = mine.length ? Math.max.apply(null, mine.map(function (a) { return a.full; })) : null;
        return '<button type="button" class="quiz-pick' + (mine.length ? " taken" : "") + '" data-n="' + n + '">' +
            '<strong>Practice quiz ' + n + '</strong><span>' + qz.length + ' situations</span>' +
            '<span class="pick-count">' + (mine.length ? "Taken " + mine.length + (mine.length === 1 ? " time" : " times") + " &middot; best " + best + "/" + qz.length : "Not taken yet") + "</span></button>";
    }).join("");
    document.querySelectorAll(".quiz-pick").forEach(function (b) { b.addEventListener("click", function () { start(+b.dataset.n); }); });
}
showPicker();
document.getElementById("tab-quiz").addEventListener("click", function (e) { e.preventDefault(); tab("quiz"); });
document.getElementById("tab-results").addEventListener("click", function (e) { e.preventDefault(); tab("results"); });
if (location.hash === "#results") tab("results");
