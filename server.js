
const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MySQL Database Connection
const db = mysql.createConnection({
    host: "abc",
    user: "root",
    password: "@*********",
    database: "donar"
});

db.connect(err => {
    if (err) console.error("Database connection failed:", err);
    else console.log("✅ Connected to MySQL");
});

// 🚀 User Signup
app.post("/signup", (req, res) => {
    const { name, email, password } = req.body; 
    const hashedPassword = bcrypt.hashSync(password, 8);

    db.query("INSERT INTO tb (name, email, password) VALUES (?, ?, ?)", 
        [name, email, hashedPassword], 
        (err) => {
            if (err) res.json({ success: false, message: "Signup failed" });
            else res.json({ success: true, message: "Signup successful" });
        }
    );
});

// 🚀 User Login
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM tb WHERE email = ?", [email], (err, result) => {
        if (err || result.length === 0) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        const user = result[0];
        if (bcrypt.compareSync(password, user.password)) {
            res.json({ success: true, message: "Login successful" });
        } else {
            res.json({ success: false, message: "Invalid email or password" });
        }
    });
});

// 🚀 Blood Donor Registration

app.post("/registerDonor", (req, res) => {
    const { name, email, contact, bloodGroup } = req.body;

    if (!name || !email || !contact || !bloodGroup) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const sql = "INSERT INTO dnr (name, email, contact, bloodGroup) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, contact, bloodGroup], (err, result) => {
        if (err) {
            console.error("Database Insertion Error:", err);
            return res.status(500).json({ success: false, message: "Donor registration failed", error: err.message });
        }

        res.status(201).json({ success: true, message: "Donor registered successfully", insertedId: result.insertId });
    });
});

// 🚀 Search Blood Donors by Blood Group
app.get("/searchDonor", (req, res) => {
    const { bloodGroup } = req.query;

    db.query(
        "SELECT name, email, contact, bloodGroup FROM dnr WHERE bloodGroup = ?", 
        [bloodGroup], 
        (err, results) => {
            if (err) res.json({ success: false, message: "Error fetching donors" });
            else res.json(results);
        }
    );
});

/// new 
const bloodBanks = [
    { city: "Delhi", hospital: "AIIMS", bloodGroups: ["A+", "B-", "O+"] },
    { city: "Mumbai", hospital: "Lilavati Hospital", bloodGroups: ["A-", "O+", "AB+"] },
    { city: "Bangalore", hospital: "Manipal Hospital", bloodGroups: ["B+", "AB-", "O-"] },
    { city: "Kolkata", hospital: "Apollo Hospital", bloodGroups: ["A+", "B+", "O+"] },
      { city: "Agartala", hospital: "Apollo Hospital", bloodGroups: ["A+", "B+", "O+"] },
        { city: "Varanasi", hospital: "Apollo Hospital", bloodGroups: ["A+", "B+", "O+"] },



];

// API Endpoint to fetch blood availability
app.get("/searchHospital", (req, res) => {
    const city = req.query.city;
    if (!city) {
        return res.status(400).json({ error: "City parameter is required" });
    }

    // Filter hospitals based on city
    const results = bloodBanks.filter((bank) => bank.city.toLowerCase() === city.toLowerCase());

    if (results.length === 0) {
        return res.json({ message: "No hospitals found in this city with available blood." });
    }

    res.json(results);
});

// Start the server

const PORT = 5513;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
