export default () => {
    const products = [
        {
            "sku": "P001",
            "name": "Laptop Gaming",
            "price": 1500,
            "stock": 15
        },
        {
            "sku": "P002",
            "name": "Monitor Ultra-Wide",
            "price": 450,
            "stock": 30
        },
        {
            "sku": "P003",
            "name": "Keyboard Mekanik",
            "price": 120,
            "stock": 50
        }
    ];
    return JSON.stringify(products);
}