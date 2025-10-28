import { getTransactions } from "../data/dataManager.js";

export function filterTransactionsByType(type) {
    const allTransactions = getTransactions();

    if (type.toLowerCase() === "all") {
        return allTransactions;
    }

    return allTransactions.filter(transaction => transaction.type.toLowerCase() === type.toLowerCase());
}

