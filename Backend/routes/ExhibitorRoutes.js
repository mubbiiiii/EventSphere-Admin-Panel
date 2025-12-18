const express = require('express');
const router = express.Router();

const path = require('path');
const exhibitorController = require('../controllers/ExhibitorController');



router.post('/fetchApproveExhibitor', exhibitorController.fetchApproveExhibitor);
// router.post('/login', authController.login);
// router.get('/fetchuser', authController.fetchUsers);
// router.delete('/deleteuser/:id',authController.deleteuser);
// router.put('/edituser/:id',authController.edituser);
// router.put('/approveuser/:id',authController.approve);


// router.get('/approvefatchuser', authController.fatchapproveusers);
// router.put('/disable/:id',authController.disable);
module.exports = router;
