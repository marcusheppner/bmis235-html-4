/* The Timeline: pick an adjustment, move through its points in time. */
const TYPE_NOTE = {
    Asset: "asset", "Contra-asset": "contra-asset", Liability: "liability",
    Revenue: "revenue (raises equity)", Expense: "expense (lowers equity)"
};

function entryTable(lines) {
    if (!lines) return '<p class="no-entry">No journal entry at this point.</p>';
    return '<table class="entry"><thead><tr><th>Account</th><th>Debit</th><th>Credit</th><th>Why</th></tr></thead><tbody>' +
        lines.map(function (l) {
            const acct = l[0], side = l[1], amt = l[2], type = l[3], why = l[4];
            return '<tr class="' + (side === "Cr" ? "cr" : "dr") + '"><td><strong>' + acct + '</strong><small>' + TYPE_NOTE[type] + '</small></td>' +
                '<td>' + (side === "Dr" ? money(amt) : "") + '</td><td>' + (side === "Cr" ? money(amt) : "") + '</td><td>' + why + '</td></tr>';
        }).join("") + "</tbody></table>";
}

let adj = null, pos = 0;

function chips(family, el) {
    el.innerHTML = ADJUSTMENTS.filter(function (a) { return a.family === family; }).map(function (a) {
        return '<button type="button" class="chip-btn" data-id="' + a.id + '">' + a.name + "</button>";
    }).join("");
}

function choose(id) {
    adj = ADJUSTMENTS.find(function (a) { return a.id === id; }) || ADJUSTMENTS[0];
    document.querySelectorAll(".chip-btn").forEach(function (b) { b.classList.toggle("on", b.dataset.id === adj.id); });
    document.getElementById("tl-family").textContent = adj.family === "deferral" ? "Deferral: cash first" : "Accrual: work or use first";
    document.getElementById("tl-name").textContent = adj.name;
    document.getElementById("tl-setup").textContent = adj.setup;
    const adjPoint = adj.points.find(function (pt) { return pt.adjust; });
    const pair = adjPoint && pairOf(adjPoint.entry.map(function (l) { return l[0]; }));
    document.getElementById("tl-pair").innerHTML = pair ? "<b>" + pair.text + "</b> " + pair.how : "";
    document.getElementById("bs-name").textContent = adj.bsName;
    document.getElementById("is-name").textContent = adj.isName;
    const n = adj.points.length;
    document.getElementById("tl-track").innerHTML = adj.points.map(function (p, i) {
        const left = n === 1 ? 50 : (i / (n - 1)) * 100;
        return '<button type="button" class="tl-dot' + (p.adjust ? " adjust" : "") + (p.entry ? "" : " quiet") + '" data-i="' + i + '" style="left:' + left + '%">' +
            '<span class="dot"></span><span class="tl-label">' + p.date + (p.adjust ? "<em>Adjust</em>" : "") + "</span></button>";
    }).join("");
    document.querySelectorAll(".tl-dot").forEach(function (d) { d.addEventListener("click", function () { go(+d.dataset.i); }); });
    const slider = document.getElementById("tl-slider");
    slider.max = n - 1;
    go(0);
    try { history.replaceState(null, "", "#" + adj.id); } catch (e) {}
}

function go(i) {
    pos = Math.max(0, Math.min(adj.points.length - 1, i));
    const p = adj.points[pos];
    document.getElementById("tl-slider").value = pos;
    document.querySelectorAll(".tl-dot").forEach(function (d) { d.classList.toggle("on", +d.dataset.i === pos); d.classList.toggle("past", +d.dataset.i < pos); });
    document.getElementById("tl-date").textContent = p.date + (p.adjust ? " · Adjusting entry" : "");
    document.getElementById("tl-title").textContent = p.title;
    document.getElementById("tl-story").textContent = p.story;
    document.getElementById("tl-entry").innerHTML = entryTable(p.entry);
    document.getElementById("bs-fill").style.width = (p.bs / adj.max * 100) + "%";
    document.getElementById("is-fill").style.width = (p.is / adj.max * 100) + "%";
    document.getElementById("bs-val").textContent = money(p.bs);
    document.getElementById("is-val").textContent = money(p.is);
    document.getElementById("tl-prev").disabled = pos === 0;
    document.getElementById("tl-next").disabled = pos === adj.points.length - 1;
}

chips("deferral", document.getElementById("pick-deferral"));
chips("accrual", document.getElementById("pick-accrual"));
document.querySelectorAll(".chip-btn").forEach(function (b) { b.addEventListener("click", function () { choose(b.dataset.id); }); });
document.getElementById("tl-slider").addEventListener("input", function (e) { go(+e.target.value); });
document.getElementById("tl-prev").addEventListener("click", function () { go(pos - 1); });
document.getElementById("tl-next").addEventListener("click", function () { go(pos + 1); });
choose(location.hash.slice(1));
