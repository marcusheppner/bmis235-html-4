/* The Stories: reveal one step at a time, from the business event to the entry. */
let story = null, shown = 0;

const STEPS = [
    { q: "What actually happened in the business?", a: function (s) { return "<p>" + s.event + "</p>"; } },
    { q: "Which clock moved first: cash, or the work/use?", a: function (s) {
        return '<p><span class="tag ' + s.timing.label.toLowerCase() + '">' + s.timing.label + "</span> " + s.timing.why + "</p>"; } },
    { q: "At period end, what does the company really own or owe that the books don't show yet?", a: function (s) { return "<p>" + s.owns + "</p>"; } },
    { q: "Which accounts change, and why?", a: function (s) {
        const pair = pairOf(s.entry.map(function (e) { return e[0]; }));
        return (pair ? '<p class="pair-badge"><b>' + pair.text + "</b> " + pair.how + "</p>" : "") + '<ul class="acct-list">' + s.accounts.map(function (a) {
            return '<li><span class="arrow ' + a[1] + '">' + (a[1] === "up" ? "&uarr;" : "&darr;") + "</span><strong>" + a[0] + "</strong> " + a[2] + "</li>";
        }).join("") + "</ul>"; } },
    { q: "So the adjusting entry is&hellip;", a: function (s) {
        return '<table class="entry"><thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead><tbody>' +
            s.entry.map(function (e) {
                return '<tr class="' + (e[1] === "Cr" ? "cr" : "dr") + '"><td><strong>' + e[0] + "</strong></td><td>" + (e[1] === "Dr" ? money(e[2]) : "") + "</td><td>" + (e[1] === "Cr" ? money(e[2]) : "") + "</td></tr>";
            }).join("") + "</tbody></table>" +
            '<div class="plain trap"><strong>Word trap</strong> ' + s.trap + "</div>"; } }
];

function render() {
    document.getElementById("st-steps").innerHTML = STEPS.map(function (st, i) {
        if (i > shown) return "";
        const open = i < shown;
        return '<li class="st-step' + (open ? " open" : "") + '"><div class="st-q">' + st.q + "</div>" +
            (open ? '<div class="st-a">' + st.a(story) + "</div>" : '<button type="button" class="ghost st-show">Show</button>') + "</li>";
    }).join("");
    const btn = document.querySelector(".st-show");
    if (btn) btn.addEventListener("click", function () { shown++; render(); });
}

function choose(id) {
    story = STORIES.find(function (s) { return s.id === id; }) || STORIES[0];
    shown = 0;
    const i = STORIES.indexOf(story);
    document.querySelectorAll(".chip-btn").forEach(function (b) { b.classList.toggle("on", b.dataset.id === story.id); });
    document.getElementById("st-count").textContent = "Story " + (i + 1) + " of " + STORIES.length;
    document.getElementById("st-title").textContent = story.title;
    document.getElementById("st-prompt").textContent = story.prompt;
    document.getElementById("st-year").textContent = YEAR_NOTE;
    render();
    try { history.replaceState(null, "", "#" + story.id); } catch (e) {}
}

document.getElementById("story-pick").innerHTML = STORIES.map(function (s) {
    return '<button type="button" class="chip-btn" data-id="' + s.id + '">' + s.title + "</button>";
}).join("");
document.querySelectorAll(".chip-btn").forEach(function (b) { b.addEventListener("click", function () { choose(b.dataset.id); }); });
document.getElementById("st-all").addEventListener("click", function () { shown = STEPS.length; render(); });
document.getElementById("st-next-story").addEventListener("click", function () {
    const i = STORIES.indexOf(story);
    choose(STORIES[(i + 1) % STORIES.length].id);
    document.querySelector(".story-card").scrollIntoView({ behavior: "smooth" });
});
choose(location.hash.slice(1));
