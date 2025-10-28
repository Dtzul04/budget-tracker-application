export function sortTransactions(transactions, sortOption) {
    const option = sortOption.toLowerCase();

    if (option === "category") {
        return [...transactions].sort((a, b) =>
            a.category.localeCompare(b.category)
        );
    } else if (option === "amount") {
        return [...transactions].sort((a, b) =>
            a.amount - b.amount
        );
    }

    return transactions;
}
