export default () => {
    return(JSON.stringify({
        "city": "Jakarta",
        "date": "2025-12-01",
        "current_weather": {
            "temperature_c": 30,
            "condition": "Sunny",
            "humidity_percent": 65
        },
        "forecast": ["Sunny", "Cloudy"]
    }));
}