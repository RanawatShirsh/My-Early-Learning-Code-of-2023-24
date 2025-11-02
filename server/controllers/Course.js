const express = require('express');
const courseRouter = express.Router();
const courseData = require('../models/Course');

// ------------- Insert Course -------------- //
courseRouter.post('/addcourse', (req, res) => {
    console.log("Received Data:", req.body);
    const { course, fee } = req.body;

    courseData.create({ "course": course, "fee": parseInt(fee) })
        .then(() => res.status(200).json({ msg: 'Course Data Inserted Successfully!' }))
        .catch(() => res.status(400).json({ msg: 'Error Occurred!' }));
});

// ------------ Get All Courses ------------- //
courseRouter.get('/getcourse', (req, res) => {
    courseData.find()
        .then(courses => res.status(200).json(courses))
        .catch(() => res.status(400).json({ msg: 'Error Occurred!' }));
});

// ------------- Delete Course ------------- //
courseRouter.get('/deletecourse', (req, res) => {
    const { id } = req.query;
    
    courseData.findByIdAndDelete(id)
        .then(() => res.status(200).json({ msg: 'Course Data Deleted Successfully!' }))
        .catch(() => res.status(400).json({ msg: 'Error Occurred!' }));
});

// ------------- Update Course ------------- //
courseRouter.get('/updatecourse', (req, res) => {
    const { cid, course, fee } = req.query;
    const newValue = { course, fee };

    courseData.findByIdAndUpdate(cid, newValue)
        .then(() => res.status(200).json({ msg: 'Course Data Updated Successfully!' }))
        .catch(() => res.status(400).json({ msg: 'Error Occurred!' }));
});

// ------------- Get Course by Name ------------- //
courseRouter.get('/getcoursebyname', (req, res) => {
    const { name } = req.body;

    courseData.find({ 'course': name })
        .then(result => res.status(200).json(result))
        .catch(() => res.status(400).json({ msg: 'Error!' }));
});

// ------------- Get Course by Fee ------------- //
courseRouter.get('/getcoursebyfee', (req, res) => {
    const { val, op, sort } = req.query;
    const feeValue = parseInt(val);
    const sortFee = sort === 'asc' ? 1 : -1;
    let condition = { 'fee': {} };

    switch (op) {
        case 'gt': condition.fee["$gt"] = feeValue; break;
        case 'lt': condition.fee["$lt"] = feeValue; break;
        case 'gte': condition.fee["$gte"] = feeValue; break;
        case 'lte': condition.fee["$lte"] = feeValue; break;
        case 'ne': condition.fee["$ne"] = feeValue; break;
    }

    courseData.find(condition).sort({ "fee": sortFee })
        .then(result => res.status(200).json(result))
        .catch(() => res.status(400).json({ msg: 'Error!' }));
});

// ------------- Filter Courses by Fee ------------- //
courseRouter.get('/filtercoursebyfee', (req, res) => {
    const filters = req.query.q.split('|');
    const filterType = req.query.filter;
    const conditionArr = [];

    filters.forEach(filter => {
        const [operator, value] = filter.split(',');
        const feeCondition = { fee: {} };

        switch (operator) {
            case 'gt': feeCondition.fee["$gt"] = value; break;
            case 'lt': feeCondition.fee["$lt"] = value; break;
            case 'gte': feeCondition.fee["$gte"] = value; break;
            case 'lte': feeCondition.fee["$lte"] = value; break;
            case 'ne': feeCondition.fee["$ne"] = value; break;
        }

        conditionArr.push(feeCondition);
    });

    const condition = filterType === 'and' ? { '$and': conditionArr } : { '$or': conditionArr };

    courseData.find(condition).sort({ "fee": -1 })
        .then(result => res.status(200).json(result))
        .catch(() => res.status(400).json({ msg: 'Error!' }));
});

module.exports = courseRouter;
