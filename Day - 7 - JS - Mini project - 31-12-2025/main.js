// main.js
import { budgetManager } from "./budget.js";

// Sample data
budgetManager.addIncome(50000, "Salary");
budgetManager.addIncome(5000, "Freelance");

budgetManager.addExpense(12000, "Rent");
budgetManager.addExpense(3000, "Groceries");
budgetManager.addExpense(2000, "Internet");

// Display results
console.log("Total Income:", budgetManager.getTotalIncome());
console.log("Total Expense:", budgetManager.getTotalExpense());
console.log("Balance:", budgetManager.getBalance());
