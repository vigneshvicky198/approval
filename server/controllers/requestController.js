import db from "../config/db.js";

export const createRequest = (req, res) => {
  const { requester_name, mobile_number, request_type, request_description } = req.body;

  const sql = `
    INSERT INTO requests 
    (requester_name, mobile_number, request_type, request_description, status)
    VALUES (?, ?, ?, ?, 'pending')
  `;

  db.query(
    sql,
    [requester_name, mobile_number, request_type, request_description],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "✅ Request created successfully" });
    }
  );
};

export const getAllRequests = (req, res) => {
  const sql = `
    SELECT * FROM requests
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log("❌ Error fetching requests:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json(result);
  });
};

export const deleteRequest = (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM requests WHERE id=?`;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "🗑️ Request deleted" });
  });
};

export const updateRequest = (req, res) => {
  const { id } = req.params;
  const { requester_name, mobile_number, request_type, request_description, status } = req.body;

  const sql = `
    UPDATE requests
    SET requester_name=?, mobile_number=?, request_type=?, request_description=?, status=?
    WHERE id=?
  `;

  db.query(
    sql,
    [requester_name, mobile_number, request_type, request_description, status, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "✅ Request updated" });
    }
  );
};