
// Get HTML elements

let expenseName = document.getElementById("expenseName");
let expenseAmount = document.getElementById("expenseAmount");
let category = document.getElementById("category");

let total = document.getElementById("total");
let expenseList = document.getElementById("expenseList");

// Create an empty array

let expenses = [];

// Load saved expenses

let savedExpenses = localStorage.getItem("expenses");

if (savedExpenses !== null) {
    expenses = JSON.parse(savedExpenses);
}

// Add Expense Function

function addExpense() {

    let name = expenseName.value;
    let amount = Number(expenseAmount.value);
    let selectedCategory = category.value;

    // Check input

    if (name === "" || expenseAmount.value === "" || amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    // Create expense object

    let expense = {
        name: name,
        amount: amount,
        category: selectedCategory
    };

    // Add expense to array

    expenses.push(expense);

    // Save data

    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Clear input fields

    expenseName.value = "";
    expenseAmount.value = "";

    // Display expenses

    displayExpenses();
}

// Display Expense Function

function displayExpenses() {

    expenseList.innerHTML = "";

    let totalAmount = 0;

    // Check if expenses are empty

    if (expenses.length === 0) {
        expenseList.textContent = "No expenses added yet.";
    }

    // Display all expenses

    for (let i = 0; i < expenses.length; i++) {

        let expense = expenses[i];

        totalAmount = totalAmount + expense.amount;

        // Create expense div

        let div = document.createElement("div");
        div.className = "expense";

        // Create expense details

        let details = document.createElement("span");
        details.textContent = expense.name + " - " +
            expense.category + " - ₹" + expense.amount;

        // Create delete button

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteExpense(i);
        };

        // Add details and button

        div.appendChild(details);
        div.appendChild(deleteButton);

        expenseList.appendChild(div);
    }

    // Display total

    total.textContent = totalAmount;
}

// Delete Expense Function

function deleteExpense(index) {

    // Remove expense from array

    expenses.splice(index, 1);

    // Update localStorage

    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Display updated expenses

    displayExpenses();
}

// Display saved expenses when page opens

displayExpenses();
