import { getTransactions, transactions } from '../data/dataManager.js';

export function renderTransactions(transactionsToRender = getTransactions()) {
    const transactionList = document.getElementById('transaction-list');
    transactionList.innerHTML = ''; 
    transactionsToRender.forEach((transaction, index) => {
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item d-flex justify-content-between align-items-center';
        listItem.textContent = `${transaction.category} - ${transaction.type}: $${transaction.amount}`;

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-danger btn-sm';
        deleteButton.textContent = 'Delete';

        deleteButton.addEventListener('click', () => {
            transactions.splice(transactions.indexOf(transaction), 1); 
            renderTransactions(getTransactions());
        });

        listItem.appendChild(deleteButton);
        transactionList.appendChild(listItem);
    });
}
