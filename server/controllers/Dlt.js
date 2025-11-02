const express = require('express');
const enquiryRouter = express.Router();
const enquiryData = require('../models/Dlt');
// ------------ insert ------------ //
// dtlData.get('/enquiryData', async function (req, res) {
//     let name = req.query.name;
//     let email = req.query.email;
//     let contact = req.query.contact;
//     let password = req.query.password;
//     await enquiryData.create({
//         name: name,
//         email: email,
//         contact: contact,
//         password: password
//     }).then(result )

// });

// ---------- insert ---------- //
// enquiryRouter.get('/addInfo',async function(req,res){
//     let name = req.query.name;
//     let fName = req.query.fathersName;
//     let contact = req.query.contact;
//     let cid = req.query.id;
//     let course = {};
//     await courseData.findById(cid).then(c=> course = c);

//     enquiryData.create({ 'name':name, 'fathersName':fName,'course':course, 'contact':contact})
//          .then(c=> res.status(200).json(c)).catch(err => res.status(400).json({msg:'Error Occured!'}));
// });

// enquiryRouter.get('/updateName',async function(req,res){
//     let name = req.query.name;
//     let newName = req.query.newN;
//     let data;
//     await enquiryData.find({'name':name}).then(c=> data=c).then(c => res.status(200).send(data));
//     // enquiryData.findByIdAndUpdate(data._id,newName).then(c=>res.status(200).send(c));

// });

// // --------- Delete -----------//
// enquiryRouter.get('/deleteEnquiry', function(req,res){
//     // enquiryData.findByIdAndDelete(req.query.id).then(c=> res.status(200).json({msg:'Data Deleted !'})).catch(err=> res.status(400).json({msg:'Error Occured !'}));
//     enquiryData.findByIdAndDelete(req.query.id).then(c => res.status(200).json({msg:'Data Deleted !'})).catch(err => res.status(404).json({msg:'Error'}));
// });

// enquiryRouter.get('/mmm',function(req,res){
//     courseData.find().sort({"course":1}).limit(0).then(result => res.status(200).json(result));
// });

// // -------------- All Data -------------- //
enquiryRouter.get('/getenquirydata',function(req,res){
    enquiryData.find().then(c=> res.status(200).json(c));
});

module.exports = enquiryRouter;
