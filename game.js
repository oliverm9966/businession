const get = id => document.getElementById(id);

let round = 0;
let score = 0;
let locked = false;
const history = [];

function normalise(value) {
  return value.toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function addLine(parent, text, bold = false) {
  const line = document.createElement("p");
  const content = document.createElement(bold ? "strong" : "span");
  content.textContent = text;
  line.append(content);
  parent.append(line);
}

function showPrompt() {
  const item = PROMPTS[round];
  locked = false;
  get("round").textContent = `Dive 01 · ${round + 1} / ${PROMPTS.length}`;
  get("score").textContent = `${score} pts`;
  get("topic").textContent = item.topic;
  get("prompt").textContent = item.question;
  get("instruction").textContent = "Find a correct answer your classmates might overlook.";
  get("entry").hidden = false;
  get("entry").reset();
  get("answer").setCustomValidity("");
  get("result").replaceChildren();
  get("next").hidden = true;
  get("krill").style.top = `${round / Math.max(1, PROMPTS.length - 1) * 90}%`;
}

get("answer").addEventListener("input", () => {
  get("answer").setCustomValidity("");
});

get("entry").addEventListener("submit", event => {
  event.preventDefault();
  if (locked) return;

  const typed = get("answer").value.trim();
  const guess = normalise(typed);
  if (!guess) {
    get("answer").setCustomValidity("Enter a business term first.");
    get("answer").reportValidity();
    return;
  }

  const item = PROMPTS[round];
  const match = item.answers.find(([name, , , aliases = []]) =>
    [name, ...aliases].some(term => normalise(term) === guess)
  );

  locked = true;
  get("entry").hidden = true;
  const result = get("result");

  if (match) {
    const [name, tier, explanation] = match;
    const points = TIERS[tier];
    score += points;
    history.push(`${name} · ${tier} (+${points})`);
    addLine(result, `${tier} · +${points}`, true);
    addLine(result, `${name}. ${explanation}`);
  } else {
    history.push(`${typed} · outside this answer list (0)`);
    addLine(result, "Outside this answer list · 0 points", true);
    addLine(result, `One accepted answer was ${item.answers[0][0]}. ${item.answers[0][2]}`);
  }

  get("score").textContent = `${score} pts`;
  get("next").textContent = round === PROMPTS.length - 1 ? "See results" : "Next prompt";
  get("next").hidden = false;
  get("next").focus();
});

get("next").addEventListener("click", () => {
  if (round === PROMPTS.length) {
    round = 0;
    score = 0;
    history.length = 0;
    showPrompt();
    get("answer").focus();
    return;
  }

  round += 1;
  if (round < PROMPTS.length) {
    showPrompt();
    get("answer").focus();
    return;
  }

  get("round").textContent = "Dive 01 · complete";
  get("topic").textContent = "Business Studies";
  get("prompt").textContent = `${score} points.`;
  get("instruction").textContent = "Your seven answers, in order.";
  get("result").replaceChildren();
  history.forEach((answer, index) => addLine(get("result"), `${index + 1}. ${answer}`));
  get("next").textContent = "Play again";
});

showPrompt();
