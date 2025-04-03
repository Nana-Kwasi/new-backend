
const express = require('express');
const router = express.Router();
const usersController = require('../controllers/Users Controller')
const authMiddleware = require('../middleware/auth'); 


router.post('/', authMiddleware, usersController.createUser);


router.get('/', authMiddleware, usersController.getAllUsers);


router.put('/:id', authMiddleware, usersController.updateUser);


router.delete('/:id', authMiddleware, usersController.deleteUser);

module.exports = router;