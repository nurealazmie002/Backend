export default () => {
    const transactions = [
        {
            "id": "TX987",
            "type": "deposit",
            "amount": 500,
            "date": "2025-11-28"
        },
        {
            "id": "TX988",
            "type": "withdrawal",
            "amount": 150,
            "date": "2025-11-29"
        },
        {
            "id": "TX989",
            "type": "deposit",
            "amount": 2500,
            "date": "2025-11-30"
        }
    ];
    return JSON.stringify(transactions);
}