const pool = require('../db');

// Get all branches
const getAllBranches = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM fnb_branches');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Get branch by ID
const getBranchById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM fnb_branches WHERE id = $1', [id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Create new branch
const createBranch = async (req, res) => {
  const { branch_name, branch_code } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO fnb_branches (branch_name, branch_code, created_at) VALUES ($1, $2, NOW()) RETURNING *',
      [branch_name, branch_code]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Update branch
const updateBranch = async (req, res) => {
  const { id } = req.params;
  const { branch_name, branch_code } = req.body;
  try {
    const result = await pool.query(
      'UPDATE fnb_branches SET branch_name = $1, branch_code = $2 WHERE id = $3 RETURNING *',
      [branch_name, branch_code, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Delete branch
const deleteBranch = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM fnb_branches WHERE id = $1', [id]);
    res.sendStatus(204);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

module.exports = {
  getAllBranches,
  getBranchById,
  createBranch,
  updateBranch,
  deleteBranch
};