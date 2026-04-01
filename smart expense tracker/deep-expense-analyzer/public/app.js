async function setIncome() {
  const income = document.getElementById("income").value;

  await fetch("/set-income", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ income: Number(income) })
  });
}

async function addExpense() {
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  await fetch("/add-expense", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: Number(amount),
      category,
      date: new Date().toLocaleDateString()
    })
  });
}

async function getAnalysis() {
  const res = await fetch("/analysis");
  const data = await res.json();

  document.getElementById("total").innerText = `Total: ₹${data.total}`;
  document.getElementById("remaining").innerText = `Remaining: ₹${data.remaining}`;
  document.getElementById("burn").innerText = `Burn: ₹${data.burnRate.toFixed(2)}`;
  document.getElementById("days").innerText = `Days Left: ${data.daysLeft.toFixed(1)}`;

  let catHTML = "";
  for (let c in data.categories) {
    catHTML += `<li>${c}: ₹${data.categories[c]}</li>`;
  }
  document.getElementById("categories").innerHTML = catHTML;

  let historyHTML = "";
  data.expenses.forEach(e => {
    historyHTML += `<tr><td>${e.amount}</td><td>${e.category}</td><td>${e.date}</td></tr>`;
  });
  document.getElementById("history").innerHTML = historyHTML;

  let insights = "";

  if (data.remaining < 0) insights += "🚨 Overspending<br>";
  if (data.daysLeft < 5) insights += "⚠️ Low balance time<br>";
  if (data.burnRate > 1000) insights += "🔥 High burn rate<br>";

  document.getElementById("insights").innerHTML = insights;
}
