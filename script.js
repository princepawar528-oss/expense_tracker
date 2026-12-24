// read the saved expenses, or start with an empty array
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let deleted = JSON.parse(localStorage.getItem("deleted")) || [];

const form = document.getElementById("expense-form"); // only on add.html
const list = document.getElementById("list");
const totalText = document.getElementById("total");

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  localStorage.setItem("deleted", JSON.stringify(deleted));
}

function show() {
  list.innerHTML = ""; // clear, then draw again
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    const e = expenses[i];
    const item = document.createElement("li");
    item.textContent = e.name + " (" + e.category + "): ₹" + e.amount;

    // no form means we are on delete.html
    if (!form) {
      const btn = document.createElement("button");
      btn.textContent = "Delete";
      btn.addEventListener("click", function () {
        // remove 1 item at position i and keep it in "deleted"
        deleted.push(expenses.splice(i, 1)[0]);
        save();
        show();
      });
      item.appendChild(btn);
    }

    list.appendChild(item);
    total = total + e.amount;
  }

  totalText.textContent = total;
}

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    expenses.push({
      name: document.getElementById("name").value,
      amount: Number(document.getElementById("amount").value),
      category: document.getElementById("category").value
    });
    save();
    show();
    form.reset();
  });
}

// draws one list on totals.html and returns its sum
function fill(id, items) {
  const ul = document.getElementById(id);
  let sum = 0;
  for (const e of items) {
    const li = document.createElement("li");
    li.textContent = e.name + " (" + e.category + "): ₹" + e.amount;
    ul.appendChild(li);
    sum = sum + e.amount;
  }
  return sum;
}

if (list) {
  show(); // add.html and delete.html
}

if (document.getElementById("current-list")) { // totals.html
  const current = fill("current-list", expenses);
  const removed = fill("deleted-list", deleted);
  document.getElementById("current-total").textContent = current;
  document.getElementById("deleted-total").textContent = removed;
  document.getElementById("added-total").textContent = current + removed;
}
