const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get("/api/competitions", async (req, res) => {
    try {
        const response = await fetch(
            "https://api.football-data.org/v4/competitions",
            {
                headers: {
                    "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN
                }
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({ error: "Football data connection failed" });
    }
});

app.get("/api/standings/:id", async (req, res) => {
    try {
        const response = await fetch(
            `https://api.football-data.org/v4/competitions/${req.params.id}/standings`,
            {
                headers: {
                    "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN
                }
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({ error: "Could not load standings" });
    }
});

app.get("/api/matches/:id", async (req, res) => {
    try {
        const response = await fetch(
            `https://api.football-data.org/v4/competitions/${req.params.id}/matches`,
            {
                headers: {
                    "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN
                }
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({ error: "Could not load matches" });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`CPFootball running at http://localhost:${PORT}`);
});