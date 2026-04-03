const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

// Route khách (GET)
router.get('/', roomController.getAllRooms);
router.get('/:id', roomController.getRoomById);

// Route Admin (POST, PUT, DELETE)
router.post('/', roomController.createRoom);
router.put('/:id', roomController.updateRoom);
router.delete('/:id', roomController.deleteRoom);

module.exports = router;
