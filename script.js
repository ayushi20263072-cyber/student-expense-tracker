
console.log("JavaScript file is connected");

let total = 0;
let monthlyTotal = 0;

let currentMonth = new Date().getMonth();

let currentYear = new Date().getFullYear();

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let addButton = document.getElementById("add-expense-btn");

let expenseList = document.getElementById("expense-list");
let categoryFilter = document.getElementById("filter-category");
categoryFilter.addEventListener("change", function() {

    displayExpenses();

});


addButton.addEventListener("click", function() {
    console.log("Button clicked");

    let nameBox = document.getElementById("expense-name");
    let amountBox = document.getElementById("expense-amount");
    let categoryBox = document.getElementById("expense-category");
    let dateBox = document.getElementById("expense-date");

    let expenseName = nameBox.value;
    let amount = amountBox.value;
    
    let category = categoryBox.value;
    let date = dateBox.value;
    console.log(expenseName, amount, category, date);



    if (expenseName === "" || amount === "" || Number(amount) <= 0) {
    alert("Please enter a valid expense name and amount.");
    return;


}

    let expense = {
    name: expenseName,
    amount: Number(amount),
    category: category,
    date: date
};
    console.log(expense);

    expenses.push(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    console.log(expenses);
    total = total + Number(amount);

    let totalDisplay = document.getElementById("total-expenses");

    totalDisplay.textContent = "₹" + total;

    let newExpense = document.createElement("div");

    newExpense.textContent = expenseName + " | " + category + " | ₹" + amount + " | " + date;
    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    

    newExpense.appendChild(deleteButton);

    expenseList.appendChild(newExpense);
    nameBox.value = "";
    amountBox.value = "";


    deleteButton.addEventListener("click", function() {

    newExpense.remove();

    total = total - Number(amount);

    totalDisplay.textContent = "₹" + total;

});
});

function displayExpenses() {
    expenseList.innerHTML = "";
    total = 0;
    console.log("Display function is running");
    expenses.forEach(function(expense) {

        total = total + expense.amount;
        let expenseMonth = new Date(expense.date).getMonth();

        let expenseYear = new Date(expense.date).getFullYear();

        if (expenseMonth === currentMonth && expenseYear === currentYear) {
        monthlyTotal = monthlyTotal + expense.amount;
        }

        if (categoryFilter.value !== "All" &&
        expense.category !== categoryFilter.value) {
        return;
        }

    let newExpense = document.createElement("div");

    newExpense.textContent = expense.name + " | " +
    expense.category + " | ₹" +
    expense.amount + " | " +
    expense.date;
    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    let editButton = document.createElement("button");

    editButton.textContent = "Edit";

    newExpense.appendChild(editButton);
    
    editButton.addEventListener("click", function() {

    let newName = prompt("Enter new expense name:", expense.name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    let newAmount = prompt("Enter new amount:", expense.amount);

    if (newAmount === null || newAmount.trim() === "" || Number(newAmount) <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    expense.name = newName;
    expense.amount = Number(newAmount);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

});

    newExpense.appendChild(deleteButton);
    let index = expenses.indexOf(expense);
    deleteButton.addEventListener("click", function() {

    newExpense.remove();
    expenses.splice(index, 1);
    total = total - expense.amount;
    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("total-expenses").textContent = "₹" + total;
    });

    expenseList.appendChild(newExpense);

    });

    document.getElementById("total-expenses").textContent = "₹" + total;
    document.getElementById("monthly-expenses").textContent = "₹" + monthlyTotal;
}


displayExpenses();

