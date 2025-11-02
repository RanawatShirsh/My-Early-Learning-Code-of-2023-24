var jwt = require('jsonwebtoken');
var bcrypt = require('bcrypt');
var userdata = require('../models/Users');

exports.signup = (req, res) => {
    userdata.create({
        "name": req.query.name,
        "email": req.query.email,
        "password": bcrypt.hashSync(req.query.password, 8)
    }).then(c => res.status(200).json({ msg: 'Data Inserted Successfully!' }))
        .catch(err => res.status(400).json({ msg: 'Error Occured!' }));
};

exports.signin = async (req, res) => {
    let userdetail;
    await userdata.findOne({ 'email': req.query.email }).then(c => {userdetail = c})
        .catch(err => res.status(400).json({ msg: 'Error Occured!' }));

    var passwordIsVailid = bcrypt.compareSync(req.query.password, userdetail.password);
    if (!passwordIsVailid) {
        return res.status(401).send({
            accessToken: null, message: 'Invailid Password!'
        });
    }
    var token = jwt.sign({ id: userdetail._id }, "shirsh", { expiresIn: 86400 });
    res.status(400).send({
        user: { name: userdetail.name, email: userdetail.email },
        accessToken: token,
        msg: "Login"
    });
}

// -------- new changes -------- //

// exports.signin = async (req, res) => {
//     try {
//         let userdetail = await userdata.findOne({ 'email': req.query.email });
//         if (!userdetail) {
//             return res.status(404).send({ message: 'User Not Found!' });
//         }

//         var passwordIsValid = bcrypt.compareSync(req.query.password, userdetail.password);
//         if (!passwordIsValid) {
//             return res.status(401).send({
//                 accessToken: null, message: 'Invalid Password!'
//             });
//         }

//         var token = jwt.sign({ id: userdetail._id }, "shirsh", { expiresIn: 86400 });
//         res.status(200).send({
//             user: { name: userdetail.name, email: userdetail.email },
//             accessToken: token,
//             msg: "Login"
//         });
//     } catch (err) {
//         res.status(500).json({ msg: 'Error Occurred!' });
//     }
// };

// exports.signin = async (req, res) => {
//     try {
//         let userdetail = await userdata.findOne({ 'email': req.query.email });
//         if (!userdetail) {
//             return res.status(404).send({ message: 'User Not Found!' });
//         }

//         var passwordIsValid = bcrypt.compareSync(req.query.password, userdetail.password);
//         if (!passwordIsValid) {
//             return res.status(401).send({
//                 accessToken: null, message: 'Invalid Password!'
//             });
//         }

//         var token = jwt.sign({ id: userdetail._id }, "shirsh", { expiresIn: 86400 });
//         res.status(200).send({
//             user: { name: userdetail.name, email: userdetail.email },
//             accessToken: token,
//             msg: "Login"
//         });
//     } catch (err) {
//         res.status(500).json({ msg: 'Error Occurred!' });
//     }
// };
