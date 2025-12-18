const express = require('express');
const {
    createVenue,
    getVenues,
    getVenueById,
    updateVenue,
    deleteVenue,
    requestBooth,
    approveBooth
} = require('../controllers/VenueController');

const router = express.Router();


router.post('/', createVenue);
router.get('/', getVenues);
router.get('/:id', getVenueById);
router.put('/:id', updateVenue);
router.delete('/:id', deleteVenue);

router.post('/request-booth', requestBooth);
router.post('/approve-booth', approveBooth);

module.exports = router;
