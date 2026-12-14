// Import express.js
const express = require("express");

// Create express app
var app = express();

// Add static files location
app.use(express.static("static"));

// Get the functions in the db.js file to use
const db = require('./services/db');

// Create a route for root - /
app.get("/", function(req, res) {
    res.send("Ashish Gupta");
});

app.get("/roehampton", function(req, res) {
    console.log(req.url);
    res.send("hello roehampton student");
});

// Create a route for testing the db
app.get("/student/:name/:id", function(req, res) {
    const name = req.params.name;
    const id = req.params.id;

    console.log(req.params);

    if (!/^\d+$/.test(id)) {
        return res.status(400).send("Invalid student ID");
    }

    res.type("text").send(
        "Student name: " + name + " | Student ID: " + id
    );
});

app.get("/db_test/:id", async function(req, res) {
    const id = Number(req.params.id);

    if (!/^\d+$/.test(req.params.id) ||
        !Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).send("Invalid ID");
    }

    try {
        const sql = "SELECT name FROM test_table WHERE id = ?";
        const rows = await db.query(sql, [id]);

        if (rows.length === 0) {
            return res.status(404).send("Record not found");
        }

        const name = String(rows[0].name)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

        res.send("<strong>" + name + "</strong>");

    } catch (error) {
        console.error(error.message);
        res.status(500).send("Database query failed");
    }
});


// Create a route for /goodbye
// Responds to a 'GET' request
app.get("/goodbye", function(req, res) {
    res.send("Goodbye world!");
});

// Create a dynamic route for /hello/<name>, where name is any value provided by user
// At the end of the URL
// Responds to a 'GET' request
app.get("/hello/:id", function(req, res) {
    console.log(req.params);
    res.type("text").send("Hello " + req.params.id);
});

// Start server on port 3000
app.listen(3000,function(){
    console.log(`Server running at http://127.0.0.1:3000/`);
});