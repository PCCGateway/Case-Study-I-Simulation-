
const data = JSON.parse(localStorage.getItem("gigTheorySim") || "{}");

function goTo(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
}

function checkedValue(name) {
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : "";
}

function val(id) {
  return document.getElementById(id)?.value?.trim() || "";
}

function store() {
  localStorage.setItem("gigTheorySim", JSON.stringify(data));
}

function saveInitial() {
  data.initial = checkedValue("initial");
  data.initialWhy = val("initialWhy");
  store();
  goTo("functionalism");
}

function saveTheory(theory) {
  if (theory === "functionalism") {
    data.funcMC = checkedValue("funcMC");
    data.funcResponse = val("funcResponse");
    store(); goTo("conflict");
  } else if (theory === "conflict") {
    data.confMC = checkedValue("confMC");
    data.confResponse = val("confResponse");
    store(); goTo("symbolic");
  } else if (theory === "symbolic") {
    data.symResponse = val("symResponse");
    store(); goTo("feminist");
  } else if (theory === "feminist") {
    data.femMC = checkedValue("femMC");
    data.femResponse = val("femResponse");
    store(); goTo("institutions");
  }
}

function selectLabel(button, label) {
  document.querySelectorAll(".label-grid button").forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");
  data.selectedLabel = label;
  const responses = {
    "independent contractor": "This label emphasizes autonomy and personal responsibility. It may also make limited benefits or protections seem more expected.",
    "partner": "This label suggests equality and cooperation, even though the company and driver may not have equal control over rules or resources.",
    "employee": "This label can imply a formal employment relationship, workplace protections, and employer responsibilities.",
    "entrepreneur": "This label emphasizes independence, risk-taking, and business ownership—even when a worker does not control the larger platform.",
    "gig worker": "This label highlights short-term or task-based work and can connect an individual experience to a larger labor trend.",
    "ride-share driver": "This label frames the work around transportation and service rather than around the employment relationship itself."
  };
  document.getElementById("labelFeedback").textContent = responses[label];
  store();
}

function saveInstitutions() {
  data.institutions = [...document.querySelectorAll('input[name="institutions"]:checked')].map(x => x.value);
  data.institutionResponse = val("institutionResponse");
  store(); goTo("matrix");
}

function saveMatrix() {
  ["mFuncFocus","mFuncConcept","mFuncSolution","mConfFocus","mConfConcept","mConfSolution",
   "mSymFocus","mSymConcept","mSymSolution","mFemFocus","mFemConcept","mFemSolution"].forEach(id => data[id] = val(id));
  store(); goTo("debate");
}

function saveDebate() {
  data.debate = checkedValue("debate");
  data.debateResponse = val("debateResponse");
  store(); goTo("research");
}

function saveResearch() {
  ["articleTitle","articleSource","articleLink","articleDate","articleTheory","articleAnalysis","articleReframe"].forEach(id => data[id] = val(id));
  store(); goTo("reflection");
}

function saveReflection() {
  ["interviewPerson","interviewPoint","interviewTheory1","interviewAnalysis1","interviewTheory2","interviewAnalysis2"].forEach(id => data[id] = val(id));
  store(); goTo("final");
}

function esc(s) {
  return (s || "No response entered.")
    .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}

function section(title, body) {
  return `<h3>${title}</h3>${body}`;
}

function answer(label, value) {
  return `<p><strong>${label}</strong></p><div class="answer">${esc(value)}</div>`;
}

function finishSimulation() {
  data.bestTheory = val("bestTheory");
  data.bestTheoryWhy = val("bestTheoryWhy");
  data.metacog = val("metacog");
  data.studentName = val("studentName");
  store();

  const matrix = `
    <table>
      <thead><tr><th>Perspective</th><th>Main Focus</th><th>Key Concepts</th><th>Possible Response</th></tr></thead>
      <tbody>
        <tr><th>Functionalism</th><td>${esc(data.mFuncFocus)}</td><td>${esc(data.mFuncConcept)}</td><td>${esc(data.mFuncSolution)}</td></tr>
        <tr><th>Conflict Theory</th><td>${esc(data.mConfFocus)}</td><td>${esc(data.mConfConcept)}</td><td>${esc(data.mConfSolution)}</td></tr>
        <tr><th>Symbolic Interactionism</th><td>${esc(data.mSymFocus)}</td><td>${esc(data.mSymConcept)}</td><td>${esc(data.mSymSolution)}</td></tr>
        <tr><th>Feminist Theory</th><td>${esc(data.mFemFocus)}</td><td>${esc(data.mFemConcept)}</td><td>${esc(data.mFemSolution)}</td></tr>
      </tbody>
    </table>`;

  document.getElementById("summaryContent").innerHTML =
    `<p><strong>Student:</strong> ${esc(data.studentName)}</p>` +
    section("Initial Reaction",
      answer("What stood out first?", data.initial) +
      answer("Why?", data.initialWhy)) +
    section("Functionalist Lens",
      answer("Functionalist-style question selected", data.funcMC) +
      answer("Function and dysfunction", data.funcResponse)) +
    section("Conflict Lens",
      answer("Conflict-style question selected", data.confMC) +
      answer("Power analysis", data.confResponse)) +
    section("Symbolic Interactionist Lens",
      answer("Label examined", data.selectedLabel) +
      answer("Language and identity analysis", data.symResponse)) +
    section("Feminist Lens",
      answer("Feminist-style question selected", data.femMC) +
      answer("Paid and unpaid labor analysis", data.femResponse)) +
    section("Social Institutions",
      answer("Institutions selected", (data.institutions || []).join(", ")) +
      answer("How they intersect", data.institutionResponse)) +
    section("Theoretical Application Matrix", matrix) +
    section("Opportunity or Exploitation?",
      answer("Position", data.debate) +
      answer("Theory-based defense", data.debateResponse)) +
    section("Research Connection",
      answer("Article title", data.articleTitle) +
      answer("Source", data.articleSource) +
      answer("Publication date", data.articleDate) +
      answer("Link", data.articleLink) +
      answer("Theory reflected", data.articleTheory) +
      answer("Evidence for theory", data.articleAnalysis) +
      answer("Different theoretical framing", data.articleReframe)) +
    section("Personal Reflection / Interview",
      answer("Person interviewed", data.interviewPerson) +
      answer("Important point shared", data.interviewPoint) +
      answer("Theory #1", data.interviewTheory1) +
      answer("Analysis #1", data.interviewAnalysis1) +
      answer("Theory #2", data.interviewTheory2) +
      answer("Analysis #2", data.interviewAnalysis2)) +
    section("Final Analysis",
      answer("Most useful perspective", data.bestTheory) +
      answer("Why?", data.bestTheoryWhy) +
      answer("How multiple theories changed my thinking", data.metacog));

  goTo("summary");
}

function downloadSummary() {
  const text = document.getElementById("summaryContent").innerText;
  const blob = new Blob([text], {type: "text/plain"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safe = (data.studentName || "student").replace(/[^a-z0-9]/gi, "_");
  a.href = url;
  a.download = `${safe}_gig_economy_case_study.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// Restore saved values
window.addEventListener("DOMContentLoaded", () => {
  Object.keys(data).forEach(key => {
    const el = document.getElementById(key);
    if (el && typeof data[key] === "string") el.value = data[key];
  });

  ["initial","funcMC","confMC","femMC","debate"].forEach(name => {
    if (data[name]) {
      const match = [...document.querySelectorAll(`input[name="${name}"]`)].find(i => i.value === data[name]);
      if (match) match.checked = true;
    }
  });

  if (Array.isArray(data.institutions)) {
    document.querySelectorAll('input[name="institutions"]').forEach(i => i.checked = data.institutions.includes(i.value));
  }
});
