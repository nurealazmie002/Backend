export default () => {
    const peopleData = [
        {
            "name": "John",
            "age": 30,
            "city": "New York" 
        },
        {
            "name": "asha",
            "age": 18,
            "city": "Los Angeles"
        },
        {
            "name": "Mike",
            "age": 35,
            "city": "Chicago"
        }
    ];

    return JSON.stringify(peopleData);
}