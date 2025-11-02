const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    course: { type: String, required: true },
    fee: { type: Number, required: true }
});

module.exports = mongoose.model('Course', CourseSchema);

// agr hm chahte hn ki database mai plural form m data na save ho to

// module.exports = mongoose.model('Course', CourseSchema, 'course');
