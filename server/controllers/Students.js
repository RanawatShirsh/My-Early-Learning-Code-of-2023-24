const express = require('express');
const studentRouter = express.Router();
const studentData = require('../models/Students');
const courseData = require('../models/Course');
const verifyToken = require('../middleware/auth');
// const ObjectId = require('mongodb').ObjectId;
 
studentRouter.get('/addstudentdata', async function (req, res) {
    let name = req.query.name;
    let penfee = parseInt(req.query.penfee);
    let cid = req.query.cid;
    let course = {};
    await courseData.findById(cid).then(result => course = result);
    /* courseData.find({"_id":new ObjectId('652a073ab08750c98053af14')})
    .then(result=> course = result);
    //res.send(course);*/
    studentData.create({ 'name': name, 'pendingFee': penfee, 'course': course })
        .then(result => res.status(200).json({ msg: 'Data Inserted!' }));
});

// ---------- All_Student_Data ---------- //
studentRouter.get('/getstudentsdata', function (req, res) {
    let lm = parseInt(req.query.limit);
    let pn = parseInt(req.query.pg);
    let sk = lm * (pn - 1);
    if (sk <= 0)
        studentData.find().sort().limit(lm).then(c => res.status(200).json(c))
            .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
    else
        studentData.find().sort().limit(lm).skip(sk).then(c => res.status(200).json(c))
            .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
});

// -------------------------------------------------------------

// // ---------- All_Student_Data ---------- //
// studentRouter.get('/getstudentsdata',verifyToken, function (req, res) {
//     if(req.user=="undefined"){
//     res.status(403).send({msg:"Invalid Token"});
//     }
//     else{

//     let lm = parseInt(req.query.limit);
//     let pn = parseInt(req.query.pg);
//     let sk = lm * (pn - 1);
//     if (sk <= 0)
//         studentData.find().sort().limit(lm).then(c => res.status(200).json(c))
//             .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
//     else
//         studentData.find().sort().limit(lm).skip(sk).then(c => res.status(200).json(c))
//             .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
// }
// });

// studentRouter.get('/getstudentpages', function (req, res) {
//     studentData.countDocuments().then(c => res.status(200).json(c))
//         .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
// });

studentRouter.get('/filterstudents', function (req, res) {
    let val = parseInt(req.query.val);
    let op = req.query.op;
    let col_name = req.query.col;
    let sortfee = req.query.sort;
    let cname = "course.fee";
    if (col_name == "pendingFee")
        cname = "pendingFee";

    if (sortfee == "asc") {
        sortfee = 1;
    }
    else {
        sortfee = -1;
    }
    let cond = { 'fee': { op: val } }
    if (op == 'gt') {
        cond = { [cname]: { "$gt": val } };
    }
    if (op == 'lt') {
        cond = { [cname]: { "$lt": val } }
    }
    if (op == 'gte') {
        cond = { [cname]: { "$gte": val } }
    }
    if (op == 'lte') {
        cond = { [cname]: { "$lte": val } }
    }
    if (op == 'ne') {
        cond = { [cname]: { "$ne": val } }
    }

    studentData.find(cond).then(result => res.status(200).json(result))
        .catch(err => res.status(400).json({ msg: 'Error!' }));
});

studentRouter.get('/deletestudentdata', function (req, res) {
    studentData.findByIdAndDelete(req.query.id).then(c => res.status(200).json({ msg: 'Data Deleted Successfully!' }))
        .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
});

studentRouter.get('/updatestudentdata', async function (req, res) {
    let sid = req.query.sid;
    let cid = req.query.cid;
    let course = {};
    await courseData.findById(cid).then(result => course = result);
    let new_value = { "name": req.query.name, "pendingFee": parseInt(req.query.pendingFee), "course": course };
    studentData.findByIdAndUpdate(sid, new_value).then(c => res.status(200).json({ msg: 'Data Updated Successfully!' }))
        .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
});

studentRouter.get('/getstudentbyname', function (req, res) {
    let name = req.query.name;
    studentData.find({ 'name': { '$regex': name } }).then(result => res.status(200).json(result))
        .catch(err => res.status(400).json({ msg: 'Error!' }));
});



studentRouter.get('/getstudentbypenfee', function (req, res) {
    let penfee = req.query.penfee;
    studentData.find({ 'pendingFee': penfee }).then(result => res.status(200).json(result))
        .catch(err => res.status(400).json({ msg: 'Error!' }));
});

module.exports = studentRouter;
