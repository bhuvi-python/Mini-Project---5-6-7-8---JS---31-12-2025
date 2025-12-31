 

// Factory function
function createBudgetManager() {
    let incomes = [];
    let expenses = [];

    function addIncome(amount, description) {
        incomes.push({ amount, description });
    }

    function addExpense(amount, description) {
        expenses.push({ amount, description });
    }

    function getTotalIncome() {
        return incomes.reduce((sum, item) => sum + item.amount, 0);
    }

    function getTotalExpense() {
        return expenses.reduce((sum, item) => sum + item.amount, 0);
    }

    function getBalance() {
        return getTotalIncome() - getTotalExpense();
    }

    return {
        addIncome,
        addExpense,
        getTotalIncome,
        getTotalExpense,
        getBalance
    };
}

// Export factory
export const budgetManager = createBudgetManager();
