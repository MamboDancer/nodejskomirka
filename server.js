const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors()); // дозволяє CORS
app.use(express.json());

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxs36ijbLBfosY744OTjU2kxPEaLOGHyVsqiNwZigDRdf9-4w21PJmX8GWYqXlu6eONzw/exec"; // твій URL Apps Script

let preload = []

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
})

app.get("/api/sheet", async (req, res) => {
    res.json(preload);
});

app.post("/api/sheet", async (req, res) => {
    try {
        const r = await fetch(SCRIPT_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(req.body),
        });
        const data = await r.json();
        const preload_r = await fetch(SCRIPT_URL);
        const preload_data = await preload_r.json()
        preload = preload_data.data

        res.json(data);
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err.message});
    }
});

// app.get("/api/courses", (req, res) => {
//     res.sendFile(path.join(__dirname, "courses.json"))
// })

app.listen(3000, async () => {
    console.log("✅ Proxy running on http://localhost:3000")
    const r = await fetch(SCRIPT_URL);
    const data = await r.json()
    preload = data.data
    setInterval(async () => {
        const r = await fetch(SCRIPT_URL);
        const data = await r.json()
        preload = data.data
        console.log("AutoPreload")
    }, 10 * 60 * 1000)
    console.log("Sucessfully preloaded google sheet!")
});
