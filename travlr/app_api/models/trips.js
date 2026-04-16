const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  code: { type: String },
  name: { type: String, required: true },
  length: { type: String },
  start: { type: String },
  resort: { type: String },
  perPerson: { type: String },
  image: { type: String },
  description: { type: String }
});

mongoose.model('trips', tripSchema);