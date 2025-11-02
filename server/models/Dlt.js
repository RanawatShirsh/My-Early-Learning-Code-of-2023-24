const mongoose = require('mongoose');

const dltSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
});

module.exports = Dlt = mongoose.model('enquiryaan', dltSchema);

