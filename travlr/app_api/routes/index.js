const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

const passport = require('passport');
require('../config/passport');

// AUTH ROUTES
router.post('/register', authController.register);
router.post('/login', authController.login);

// PUBLIC ROUTES
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripId', tripsController.tripsFindById);

// PROTECTED ROUTES
router.post(
  '/trips',
  passport.authenticate('jwt', { session: false }),
  tripsController.tripsAddTrip
);

router.put(
  '/trips/:tripId',
  passport.authenticate('jwt', { session: false }),
  tripsController.tripsUpdateTrip
);

router.delete(
  '/trips/:tripId',
  passport.authenticate('jwt', { session: false }),
  tripsController.tripsDeleteTrip
);

module.exports = router;