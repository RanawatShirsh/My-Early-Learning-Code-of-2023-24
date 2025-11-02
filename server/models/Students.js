const mongoose = require('mongoose');

const studentsSchema = new mongoose.Schema({
    name: { type: String, required: true },
    course: {
        courseName: { type: String, required: true },
        fee: { type: Number, required: true }
    },
    pendingFee: { type: Number, required: true }
});
// Students(DB collection name) //
module.exports = Students = mongoose.model('Students', studentsSchema);
