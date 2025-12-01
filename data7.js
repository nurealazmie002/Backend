export default () => {
    const team = [
        {
            "member_id": 1,
            "name": "Bambang",
            "role": "Lead Developer",
            "is_available": true
        },
        {
            "member_id": 2,
            "name": "Citra",
            "role": "UX Designer",
            "is_available": false
        },
        {
            "member_id": 3,
            "name": "Deni",
            "role": "QA Tester",
            "is_available": true
        }
    ];
    return JSON.stringify(team);
}