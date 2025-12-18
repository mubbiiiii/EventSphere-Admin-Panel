const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const AuthController = require('../controllers/AuthController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, '../../shared/uploads/profile'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname)
    cb(null, unique)
  }
});
const upload = multer({ storage });

router.post('/register', upload.single('profileImage'), AuthController.register);
router.post('/login', AuthController.login);

router.get('/fetchUsers', AuthController.fetchUsers);
router.get('/fetchExhibitors', AuthController.fetchExhibitors);

router.get('/pending-users', AuthController.getPendingUsers);
router.get('/approved-users', AuthController.getApprovedUsers);
router.get('/approval-requests', AuthController.getApprovalRequests);

router.put('/approve/:id', AuthController.approveUser);
router.put('/disable/:id', AuthController.disableUser);

router.delete('/user/:id', AuthController.deleteUser);
router.put('/user/:id', AuthController.editUser);

module.exports = router;
