const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "Hotel_Booking_System"
});

// Connect database
db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("MySQL connected successfully");
    }
});

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Save booking
app.post("/book", (req, res) => {
    const { name, email, roomType, nights, totalPrice } = req.body;

    const sql = `
        INSERT INTO bookings (name, email, room_type, nights, total_price)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, email, roomType, nights, totalPrice], (err, result) => {
        if (err) {
            return res.send("<h2 style='color:red;text-align:center;'>Error saving booking</h2>");
        }

        let selectSql = "SELECT * FROM bookings";

        db.query(selectSql, (err, rows) => {
            if (err) {
                return res.send("<h2 style='color:red;text-align:center;'>Error fetching bookings</h2>");
            }

            let tableRows = "";

            rows.forEach((row) => {
                tableRows += `
                    <tr>
                        <td>${row.id}</td>
                        <td>${row.name}</td>
                        <td>${row.email}</td>
                        <td>${row.room_type}</td>
                        <td>${row.nights}</td>
                        <td>${row.total_price}</td>
                        <td>${row.created_at}</td>
                    </tr>
                `;
            });

            if (rows.length === 0) {
                tableRows = `<tr><td colspan="7">No bookings yet</td></tr>`;
            }

            res.send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Hotel Booking Records</title>
                    <style>
                        body {
                            font-family: Arial;
                            background: #f4f4f4;
                            text-align: center;
                            margin: 0;
                            padding: 20px;
                        }
                        h2 {
                            color: green;
                        }
                        table {
                            margin: 30px auto;
                            border-collapse: collapse;
                            width: 80%;
                            background: white;
                        }
                        th, td {
                            padding: 10px;
                            border: 1px solid #ccc;
                        }
                        th {
                            background: #333;
                            color: white;
                        }
                        a {
                            display: inline-block;
                            margin-top: 20px;
                            text-decoration: none;
                            background: #4a90e2;
                            color: white;
                            padding: 10px 18px;
                            border-radius: 6px;
                        }
                    </style>
                </head>
                <body>
                    <h2>Booking Saved Successfully!</h2>
                    <h3>Booking Records</h3>

                    <table>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Room</th>
                            <th>Nights</th>
                            <th>Total</th>
                            <th>Date</th>
                        </tr>
                        ${tableRows}
                    </table>

                    <a href="/">Back to Form</a>
                </body>
                </html>
            `);
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});