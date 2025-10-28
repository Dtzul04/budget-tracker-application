export function searchTransactions(transactions, searchKeyword) {
    if (!searchKeyword) {
        return transactions;
    }

    const keyword = searchKeyword.toLowerCase();

    return transactions.filter(transaction => {
        const categoryMatch = transaction.category.toLowerCase().includes(keyword);
        const amountMatch = transaction.amount.toString().includes(keyword);
        return categoryMatch || amountMatch;
    });
}
