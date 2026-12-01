const TIERS = {
  "Plankton": 10,
  "Too Clever": 15,
  "Schooler": 30,
  "Rare": 60,
  "Deep Cut": 85,
  "One in a Krillion": 100
};

const PROMPTS = [
  {
    topic: "Marketing",
    question: "Name a pricing strategy.",
    answers: [
      ["Penetration pricing", "Schooler", "A low introductory price builds market share.", ["penetration", "price penetration"]],
      ["Price skimming", "Rare", "A high introductory price targets buyers willing to pay more.", ["skimming"]],
      ["Loss leader", "Deep Cut", "A product sells below cost to draw customers into the store.", ["loss leader pricing", "loss leading"]],
      ["Price points", "One in a Krillion", "The business offers products at selected price levels.", ["price point", "price point pricing"]]
    ]
  },
  {
    topic: "Operations",
    question: "Name a transformed resource in operations.",
    answers: [
      ["Materials", "Plankton", "A bakery turns flour into bread.", ["material", "raw materials"]],
      ["Customers", "Rare", "A haircut changes the customer receiving the service.", ["customer"]],
      ["Information", "Deep Cut", "An accountant turns transaction records into financial reports.", ["data"]]
    ]
  },
  {
    topic: "Finance",
    question: "Name a source of external debt finance.",
    answers: [
      ["Bank loan", "Plankton", "The business borrows money and agrees to repay it.", ["loan", "bank loans"]],
      ["Overdraft", "Schooler", "The bank lets the business draw below zero up to an agreed limit.", ["bank overdraft"]],
      ["Mortgage", "Rare", "Property secures the loan.", ["mortgages"]],
      ["Debentures", "Deep Cut", "A company raises debt by issuing securities to investors.", ["debenture"]],
      ["Unsecured notes", "One in a Krillion", "Investors lend without a claim over specified assets as security.", ["unsecured note"]]
    ]
  },
  {
    topic: "Human resources",
    question: "Name a form of employee separation.",
    answers: [
      ["Resignation", "Plankton", "The employee chooses to leave.", ["resigning", "quitting"]],
      ["Dismissal", "Schooler", "The employer ends the employee’s employment.", ["termination", "firing"]],
      ["Retirement", "Rare", "The employee leaves at the end of their working career.", ["retiring"]],
      ["Redundancy", "Deep Cut", "The business no longer needs the employee’s role.", ["retrenchment"]]
    ]
  },
  {
    topic: "Operations",
    question: "Name an inventory management strategy or stock valuation method.",
    answers: [
      ["Just in time", "Schooler", "Inputs arrive as production needs them.", ["jit", "just in time inventory"]],
      ["First in, first out", "Rare", "The earliest inventory costs are assigned to the goods sold first.", ["fifo", "first in first out"]],
      ["Last in, first out", "Deep Cut", "The most recent inventory costs are assigned to goods sold first.", ["lifo", "last in first out"]]
    ]
  },
  {
    topic: "Marketing",
    question: "Name a way to segment a consumer market.",
    answers: [
      ["Demographic", "Plankton", "Group customers by characteristics such as age or income.", ["demographics", "demographic segmentation"]],
      ["Geographic", "Schooler", "Group customers by location.", ["geographical", "geographic segmentation"]],
      ["Behavioural", "Rare", "Group customers by behaviour such as usage or loyalty.", ["behavioral", "behavioural segmentation", "behavioral segmentation"]],
      ["Psychographic", "Deep Cut", "Group customers by lifestyle, interests or values.", ["psychographics", "psychographic segmentation"]]
    ]
  },
  {
    topic: "Finance",
    question: "Name a way a business can improve its cash flow.",
    answers: [
      ["Collect debts sooner", "Plankton", "Earlier customer payments bring cash into the business sooner.", ["collect receivables faster", "chase debtors"]],
      ["Negotiate longer payment terms", "Schooler", "An agreed later payment date delays cash outflows.", ["extend payables", "delay payments to suppliers"]],
      ["Offer early payment discounts", "Rare", "A discount encourages customers to pay sooner.", ["discount for early payment", "early payment discount"]],
      ["Factoring", "One in a Krillion", "The business sells its receivables to obtain cash sooner.", ["debt factoring", "factor receivables"]]
    ]
  }
];
