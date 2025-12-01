import http from "http";
import hello from "./hello.js";
import moment from "moment";
import orang3 from "./orang3.js";
import orangAll from "./orangAll.js";
import data1 from "./data1.js";
import data2 from "./data2.js";
import data3 from "./data3.js";
import data4 from "./data4.js";
import data5 from "./data5.js";
import data6 from "./data6.js";
import data7 from "./data7.js";

const server = http.createServer((req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*"); // CORS headers
    res.writeHead(200, {"Content-Type": "text/plain"});
    // res.write(hello() + "\n");
    // res.write(moment().calendar());
    // res.write(JSON.stringify({
    //     "name": "John",
    //     "age": 30
    // }));
    const url = req.url;
    if (url === "/") {
        res.write(hello());
    }
    else if (url === "/time") {
        res.write(moment().calendar());
    }
    else if (url === "/orang1") {
        res.write(JSON.stringify({
            "name": "John",
            "age": 30
        }));
    }
    else if (url === "/orang2") {
        res.write(JSON.stringify({
            "name": "asha",
            "age": 18
        }));
    }
    else if (url === "/orang3") {
        res.write(orang3());
    }
    else if (url === "/orangAll") {
        res.write(orangAll());
    }
    else if (url === "/data1") {
        res.write(data1());
    }
    else if (url === "/data2") {
        res.write(data2());
    }
    else if (url === "/data3") {
        res.write(data3());
    }
    else if (url === "/data4") {
        res.write(data4());
    }
    else if (url === "/data5") {
        res.write(data5());
    }
    else if (url === "/data6") {
        res.write(data6());
    }
    else if (url === "/data7") {
        res.write(data7());
    }
    else {
        res.write("404 not found");
    }
    res.end();
});

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000/");
});