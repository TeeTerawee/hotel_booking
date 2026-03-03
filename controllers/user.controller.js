const express = require('express');
const conn = require('../db');
const bcrypt = require('bcrypt');
const cors = require('cors');
const jwt = require("jsonwebtoken");
const { authMiddleware } = require('../services/auth.service');

const userController = express.Router();

userController.post("/register", async (req, res) => {
  try {
    const { name, telephone, email, password } = req.body;

    if (!name || !telephone || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const [exist] = await conn.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (exist.length > 0) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const [result] = await conn.execute(
      "INSERT INTO users (name, telephone, email, password_hash) VALUES (?, ?, ?, ?)",
      [name, telephone, email, hash]
    );

    res.status(201).json({
      message: "Registered successfully",
      userId: result.insertId
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

userController.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await conn.execute(
      "SELECT id, email, password_hash, role FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: false
    });

    res.json({ message: "Login successful" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login error" });
  }
});

userController.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logout successful" });
});

userController.get("/hotels", authMiddleware, async (req, res) => {
  const [rows] = await conn.execute("SELECT * FROM hotels");
  res.json(rows);
});

userController.post("/bookings", authMiddleware, async (req, res) => {
  try {
    const { hotel_id, check_in, nights } = req.body;

    if (nights > 3) {
      return res.status(400).json({ message: "Max 3 nights allowed" });
    }

    await conn.execute(
      "INSERT INTO bookings (user_id, hotel_id, check_in, nights) VALUES (?, ?, ?, ?)",
      [req.user.id, hotel_id, check_in, nights]
    );

    res.status(201).json({ message: "Booking created" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Booking error" });
  }
});

userController.get("/bookings", authMiddleware, async (req, res) => {
  const [rows] = await conn.execute(
    `SELECT b.*, h.name AS hotel_name 
     FROM bookings b 
     JOIN hotels h ON b.hotel_id = h.id
     WHERE b.user_id = ?`,
    [req.user.id]
  );

  res.json(rows);
});

userController.put("/bookings/:id", authMiddleware, async (req, res) => {
  const { check_in, nights } = req.body;

  if (nights > 3) return res.status(400).json({ message: "Max 3 nights" });

  const [result] = await conn.execute(
    "UPDATE bookings SET check_in=?, nights=? WHERE id=? AND user_id=?",
    [check_in, nights, req.params.id, req.user.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.json({ message: "Booking updated" });
});

userController.delete("/bookings/:id", authMiddleware, async (req, res) => {
  const [result] = await conn.execute(
    "DELETE FROM bookings WHERE id=? AND user_id=?",
    [req.params.id, req.user.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.json({ message: "Booking deleted" });
});

module.exports = userController;