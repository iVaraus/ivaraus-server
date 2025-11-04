const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const FILE = "bookings.json";

function loadBookings() {
  if (!fs.existsSync(FILE)) return {};
  return JSON.parse(fs.readFileSync(FILE));
}

function saveBookings(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

app.get("/bookings/:date", (req, res) => {
  const bookings = loadBookings();
  res.json(bookings[req.params.date] || {});
});

app.post("/bookings/:date", (req, res) => {
  const bookings = loadBookings();
  bookings[req.params.date] = req.body;
  saveBookings(bookings);
  res.json({ success: true });
});

app.listen(port, () => console.log(`iVaraus serveri käynnissä portissa ${port}`));
