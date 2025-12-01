export default () => {
    return(JSON.stringify({
        "app_name": "MyDataApp",
        "version": "1.2.0",
        "is_maintenance_mode": false,
        "available_languages": ["en", "id", "jp"],
        "max_users": 1000
    }));
}