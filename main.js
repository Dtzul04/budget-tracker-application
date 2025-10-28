import { addTransaction, getTransactions } from './data/dataManager.js';
import { renderTransactions } from './ui/uiManager.js';
import { filterTransactionsByType } from './features/filterManager.js';
import { searchTransactions } from './features/searchManager.js';
import { sortTransactions } from './features/sortManager.js';

document.getElementById('transaction-form').addEventListener('submit', event => {
    event.preventDefault();

    const amountInput = document.getElementById('amount-input');
    const categoryInput = document.getElementById('category-input');
    const typeInput = document.querySelector('input[name="transaction-type"]:checked');

    const amount = parseFloat(amountInput.value.trim());
    const category = categoryInput.value.trim();
    const type = typeInput ? typeInput.value : null;

    if (amount && category && type) {
        addTransaction({ amount, category, type });
        renderTransactionsWithFilters();

        amountInput.value = '';
        categoryInput.value = '';
        typeInput.checked = false;
        amountInput.focus();
    }
});

document.getElementById('search-input').addEventListener('input', renderTransactionsWithFilters);
document.getElementById('filter-select').addEventListener('change', renderTransactionsWithFilters);
document.getElementById('sort-select').addEventListener('change', renderTransactionsWithFilters);

function renderTransactionsWithFilters() {
    let transactions = getTransactions();

    const filterType = document.getElementById('filter-select').value;
    transactions = filterTransactionsByType(filterType);

    const searchKeyword = document.getElementById('search-input').value;
    transactions = searchTransactions(transactions, searchKeyword);

    const sortOption = document.getElementById('sort-select').value;
    transactions = sortTransactions(transactions, sortOption);

    renderTransactions(transactions);
}

renderTransactionsWithFilters();
