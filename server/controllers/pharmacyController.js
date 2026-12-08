const db = require("../config/db");

exports.listMedicines = async (_req, res) => {
  const { rows } = await db.query("SELECT id, name, stock, price FROM pharmacy_medicines ORDER BY name");
  res.json({ data: rows });
};

exports.saveMedicine = async (req, res) => {
  const { name, stock, price } = req.body || {};
  const id = req.params.id === undefined ? null : Number(req.params.id);
  if (typeof name !== "string" || !name.trim() || name.trim().length > 160 ||
      !Number.isInteger(stock) || stock < 0 || stock > 2147483647 ||
      typeof price !== "number" || !Number.isFinite(price) || price < 0 || price >= 1e10 ||
      (id !== null && (!Number.isSafeInteger(id) || id <= 0))) {
    return res.status(400).json({ message: "Enter a name, a valid stock count, and a valid price." });
  }
  try {
    const values = [name.trim(), stock, price];
    const { rows } = id === null
      ? await db.query("INSERT INTO pharmacy_medicines (name, stock, price) VALUES ($1,$2,$3) RETURNING *", values)
      : await db.query("UPDATE pharmacy_medicines SET name=$1, stock=$2, price=$3 WHERE id=$4 RETURNING *", [...values, id]);
    if (!rows.length) return res.status(404).json({ message: "Medicine not found." });
    res.status(id === null ? 201 : 200).json({ data: rows[0] });
  } catch (error) {
    if (error.code !== "23505") throw error;
    res.status(409).json({ message: "A medicine with this name already exists." });
  }
};

exports.listSales = async (_req, res) => {
  const { rows } = await db.query(`
    SELECT s.id, m.name, s.quantity, s.unit_price, s.quantity * s.unit_price AS total, s.created_at
    FROM pharmacy_sales s JOIN pharmacy_medicines m ON m.id = s.medicine_id
    ORDER BY s.created_at DESC, s.id DESC
  `);
  res.json({ data: rows });
};

exports.recordSale = async (req, res) => {
  const { medicine_id, quantity } = req.body || {};
  if (!Number.isInteger(medicine_id) || medicine_id <= 0 || medicine_id > 2147483647 ||
      !Number.isInteger(quantity) || quantity <= 0 || quantity > 2147483647) {
    return res.status(400).json({ message: "Select a medicine and enter a positive whole quantity." });
  }
  const { rows } = await db.query(`
    WITH sold AS (
      UPDATE pharmacy_medicines SET stock = stock - $2
      WHERE id = $1 AND stock >= $2
      RETURNING id, price
    )
    INSERT INTO pharmacy_sales (medicine_id, quantity, unit_price)
    SELECT id, $2, price FROM sold
    RETURNING id
  `, [medicine_id, quantity]);
  if (!rows.length) return res.status(409).json({ message: "This quantity is no longer in stock." });
  res.status(201).json({ data: rows[0] });
};

exports.listPrescriptions = async (_req, res) => {
  const { rows } = await db.query(`
    SELECT rx.id, rx.medicine_name, rx.dosage, rx.frequency, rx.duration,
           u.name AS patient_name, rx.created_at
    FROM prescriptions rx
    JOIN patients p ON p.id = rx.patient_id
    JOIN users u ON u.id = p.user_id
    ORDER BY rx.created_at DESC, rx.id DESC
  `);
  res.json({ data: rows });
};
