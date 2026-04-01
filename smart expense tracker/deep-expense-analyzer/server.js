const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let data = {
  income: 0,
  expenses: []
};

app.post("/set-income", (req, res) => {
  data.income = req.body.income;
  res.send("Income set");
});

app.post("/add-expense", (req, res) => {
  data.expenses.push(req.body);
  res.send("Expense added");
});

app.get("/analysis", (req, res) => {
  const total = data.expenses.reduce((sum, e) => sum + e.amount, 0);
  const days = new Date().getDate() || 1;

  const burnRate = total / days;
  const remaining = data.income - total;
  const daysLeft = burnRate ? remaining / burnRate : 0;

  let categories = {};

  data.expenses.forEach(e => {
    categories[e.category] = (categories[e.category] || 0) + e.amount;
  });

  res.json({
    total,
    remaining,
    burnRate,
    daysLeft,
    categories,
    expenses: data.expenses
  });
});

app.listen(3000, () => {
  console.log("🔥 Server running on http://localhost:3000");
});
