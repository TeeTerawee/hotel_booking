const express = require('express');
const conn = require('../db');
const bcrypt = require('bcrypt');
const cors = require('cors');
const jwt = require("jsonwebtoken");
const { authMiddleware, adminMiddleware } = require('../services/auth.service');

const adminController = express.Router();


adminController.get("/admin/bookings", authMiddleware, adminMiddleware, async (req, res) => {
  const [rows] = await conn.execute(
    `SELECT b.*, u.name AS user_name, h.name AS hotel_name
     FROM bookings b
     JOIN users u ON b.user_id = u.id
     JOIN hotels h ON b.hotel_id = h.id`
  );

  res.json(rows);
});

adminController.put("/admin/bookings/:id", authMiddleware, adminMiddleware, async (req, res) => {
  const { hotel_id, check_in, nights } = req.body;

  const [result] = await conn.execute(
    "UPDATE bookings SET hotel_id=?, check_in=?, nights=? WHERE id=?",
    [hotel_id, check_in, nights, req.params.id]
  );

  res.json({ message: "Admin updated booking" });
});

adminController.delete("/admin/bookings/:id", authMiddleware, adminMiddleware, async (req, res) => {
  await conn.execute("DELETE FROM bookings WHERE id=?", [req.params.id]);
  res.json({ message: "Admin deleted booking" });
});

module.exports = adminController;