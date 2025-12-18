const express = require('express');
const router = express.Router();
const hallController = require('../controllers/HallController');

// ✅ Route to add a hall assignment
router.post('/addhall', hallController.addHallAssignment);

// ✅ Route to get all hall assignments
router.get('/gethalls', hallController.getAllHalls);

// ✅ Route to delete a hall assignment by ID
router.delete('/deletehall/:id', hallController.deleteHall);

// ✅ Route to get halls by event
router.get('/halls', hallController.getHallsByEvent); 

module.exports = router;
