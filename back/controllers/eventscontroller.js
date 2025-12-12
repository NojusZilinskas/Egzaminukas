import db from "../db.js";

export const getEvents = (req, res) => {
  db.query("SELECT * FROM events", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

export const addEvent = (req, res) => {
  const { title, category, date, place } = req.body;
  const image = req.file ? req.file.filename : null;

  db.query(
    "INSERT INTO events (title, category, date, place, image) VALUES (?, ?, ?, ?, ?)",
    [title, category, date, place, image],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Event added" });
    }
  );
};
