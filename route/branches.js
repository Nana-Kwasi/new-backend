
const express = require('express');
const router = express.Router();
const branchesController = require('../controllers/branchesController');

// Get all branches
router.get('/', branchesController.getAllBranches);

// Get branch by ID
router.get('/:id', branchesController.getBranchById);

// Create new branch
router.post('/', branchesController.createBranch);

// Update branch
router.put('/:id', branchesController.updateBranch);

// Delete branch
router.delete('/:id', branchesController.deleteBranch);

module.exports = router;

