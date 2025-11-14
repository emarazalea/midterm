// Sefirot Angels
const ENERGIES = {
  keter: {
    name: "Metatron — Crown of Divine Will",
    alias: "Source • Will • Presence",
    summary: "The pulse before thought, the silent command that shapes creation.",
    history: "Metatron embodies the pure will of the Divine — the crown above comprehension. They are the scribe of heaven, translating intention into a movement of creation.",
    quote: "‘Your will be done, on earth as it is in heaven.’ — Matthew 6:10"
  },
  chokhmah: {
    name: "Raziel — Keeper of Secrets",
    alias: "Mystery • Spark • Right Action",
    summary: "A spark of divine truth before it’s shaped by thought.",
    history: "Raziel carries the Book of Secrets, revealing cosmic design in sudden sparks of knowing. They are the lightning bolt of inspiration.",
    quote: "‘It is the glory of God to conceal a matter; to search it out is the glory of kings.’ — Proverbs 25:2"
  },
  binah: {
    name: "Tzaphkiel — Angel of Understanding",
    alias: "Insight • Structure • Compassion",
    summary: "Wisdom settles into form, becoming insight and comprehension.",
    history: "Tzaphkiel governs contemplation and sacred structure, guiding souls to process divine truths with patience and compassion.",
    quote: "‘Teach me good judgment and knowledge.’ — Psalm 119:66"
  },
  chesed: {
    name: "Zadkiel — Grace and Mercy",
    alias: "Generosity • Blessing • Expansion",
    summary: "Kindness flows like water — replenishing, sustainable, alive.",
    history: "Zadkiel embodies mercy and expansive love, blessing acts of compassion with divine abundance.",
    quote: "‘Let all that you do be done in love.’ — 1 Corinthians 16:14"
  },
  gevurah: {
    name: "Kamael — Strength and Justice",
    alias: "Boundaries • Courage • Protection",
    summary: "Courage rises. Boundaries hold. Justice clears the path.",
    history: "Kamael enforces divine justice and sacred protection, helping you say brave ‘no’s and guard what matters.",
    quote: "‘Be strong and courageous. Do not be afraid…’ — Deuteronomy 31:6"
  },
  tiferet: {
    name: "Raphael — Healer of Harmony",
    alias: "Balance • Beauty • Heart",
    summary: "Center opens. Rhythm aligns. Healing flows through harmony.",
    history: "Raphael is the healer, harmonizing body, heart, and spirit. They walk beside those seeking balance and beauty.",
    quote: "‘I am Raphael, one of the seven angels who stand in the presence of God.’ — Tobit 12:15"
  },
  netzach: {
    name: "Haniel — Endurance and Grace",
    alias: "Victory • Momentum • Devotion",
    summary: "Persistence is blessed. Momentum builds. Grace carries you forward.",
    history: "Haniel blesses the long journey, guiding resilience and devotion. They're the quiet strength that keeps you moving.",
    quote: "‘Let us not grow weary of doing good…’ — Galatians 6:9"
  },
  hod: {
    name: "Michael — Splendor of Truth",
    alias: "Awe • Reverence • Discipline",
    summary: "Truth cuts clean. Reverence steadies. Awe widens the path.",
    history: "Michael defends divine truth and sacred order. Their sword clears illusion, their presence demands integrity.",
    quote: "‘Michael and his angels fought against the dragon…’ — Revelation 12:7–9"
  },
  yesod: {
    name: "Gabriel — Foundation and Communication",
    alias: "Connection • Ground • Support",
    summary: "Grounding holds. Messages land. Community sustains.",
    history: "Gabriel anchors divine messages in earthly form. They guide transitions, dreams, and sacred speech.",
    quote: "‘I am Gabriel. I stand in the presence of God…’ — Luke 1:19"
  },
  malkhut: {
  name: "Uriel and Sandalphon — Light and Earth",
  alias: "Embodiment • Service • Presence",
  summary: "Show up. Serve. Express your gifts in the world.",
  history: "Sandalphon, once the sole steward of earthly prayer, is now being lovingly guided by Uriel. As the spiritual noise of the world grew louder, Sandalphon struggled to carry the weight alone. Uriel stepped forward—not to replace, but to illuminate. With radiant clarity, Uriel mentors Sandalphon in grounded service, helping them refine their role. Together, they hold Malkhut as a living temple: one rooted in presence, the other lit by divine light.",
  quote: "‘Your word is a lamp to my feet and a light to my path.'— Psalm 119:105"
  },
};

// Map each question to its Sefirah key
const QUESTION_SLOTS = {
  q1: "keter",
  q2: "chokhmah",
  q3: "binah",
  q4: "chesed",
  q5: "gevurah",
  q6: "tiferet",
  q7: "netzach",
  q8: "hod",
  q9: "yesod",
  q10: "malkhut"
};

// Scoring weights by choice
const CHOICE_SCORES = {
  often: 2,
  sometimes: 1,
 unsure: 0,
 never: 0
};

// Utilities
function getSelectedValue(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : null;
}
function $(sel) { return document.querySelector(sel); }
function $all(sel) { return Array.from(document.querySelectorAll(sel)); }

// Validate all answered
function validateQuiz() {
  const missing = [];
  for (const q of Object.keys(QUESTION_SLOTS)) {
    if (!getSelectedValue(q)) missing.push(q);
  }
  // Visual nudge
  $all(".question").forEach(qEl => {
    const id = qEl.getAttribute("data-question-id");
    qEl.style.borderColor = missing.includes(id) ? "var(--warning)" : "var(--border)";
  });
  return missing.length === 0;
}

// Compute scores per energy based on answers
function computeScores() {
  const scores = {};
  Object.values(QUESTION_SLOTS).forEach(k => scores[k] = 0);
  for (const [qid, sefira] of Object.entries(QUESTION_SLOTS)) {
    const choice = getSelectedValue(qid);
    if (!choice) continue;
    scores[sefira] += CHOICE_SCORES[choice] || 0;
  }
  return scores;
}

// Rank energies and return all angels in order of score
function rankEnergies(scores) {
  const entries = Object.entries(scores)
    .filter(([_, score]) => score > 0) // only include angels with score > 0
    .sort((a, b) => b[1] - a[1]); // sort descending by score

  return entries.map(([key]) => key);
}



function renderResults(keys, scores, answers) {
  const container = document.getElementById("resultsContainer");
  container.innerHTML = "";

  if (!keys.length) {
    container.innerHTML = `<p>No signals detected. Try again with different answers.</p>`;
    return;
  }

  keys.forEach(key => {
    const e = ENERGIES[key];
    const el = document.createElement("div");
    el.className = "angel";
    el.innerHTML = `
      <h3>${e.name}</h3>
      <small>${e.alias}</small>
      <p>${e.summary}</p>
      <p>${e.history}</p>
      <blockquote>${e.quote}</blockquote>
      <p class="tip"><strong>Invocation:</strong> ${e.name.split(" ")[0]} I command you, as my angel, to guide me.</p>
    `;
    container.appendChild(el);
  });

  // 🌿 Unsure message
  const hasUnsure = Object.values(answers).includes("unsure");
  if (hasUnsure) {
    const unsureMsg = document.createElement("div");
    unsureMsg.className = "unsure-message";
    unsureMsg.innerHTML = `
      <p><em>You have answered one or more questions unsure.</em></p>
      <p>If you seek to deepen your connection to the divine try practicing 5 minutes of quiet meditation a day. Reading spiritual books that call to you is also helpful. Keep an open mind and be receptive to the flow.</p>
    `;
    container.appendChild(unsureMsg);
  }
}


// Reset quiz
function resetQuiz() {
  $all('input[type="radio"]').forEach(i => i.checked = false);
  $("#results").classList.remove("visible");
  $("#resultsContainer").innerHTML = "";
  $all(".question").forEach(qEl => qEl.style.borderColor = "var(--border)");
  const first = document.querySelector('[data-question-id="q1"]');
  if (first) first.focus();
}

// Event wiring
window.addEventListener("DOMContentLoaded", () => {
  // Make questions focusable for keyboard users
  $all(".question").forEach(q => q.setAttribute("tabindex", "0"));

  $("#revealBtn").addEventListener("click", () => {
    if (!validateQuiz()) {
      const d = document.createElement("div");
      d.setAttribute("role", "status");
      d.style.position = "absolute";
      d.style.left = "-9999px";
      d.textContent = "Please answer all questions to reveal angels.";
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 1200);
      return;
    }

    // Compute scores
    const scores = computeScores();
    const ranked = rankEnergies(scores);

    // Collect answers
    const answers = {};
    for (const qid of Object.keys(QUESTION_SLOTS)) {
      const choice = getSelectedValue(qid);
      if (choice) answers[qid] = choice;
    }

    // Pass all three arguments
    renderResults(ranked, scores, answers);

    $("#results").classList.add("visible");
    $("#results").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#resetBtn").addEventListener("click", resetQuiz);
});

