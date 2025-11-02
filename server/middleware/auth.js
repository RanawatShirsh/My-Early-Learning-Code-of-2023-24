const jwt = require('jsonwebtoken');
const userData = require('../models/Users');
const verifyToken = (req, res, next) => {
    if (req.headers && req.headers.authorization
        && req.headers.authorization.split(' ')[0] === "JWT") {
        jwt.verify(req.headers.authorization.split(' ')[1], 'shirsh', function (err, decode) {
            if (err) req.user = 'undefined';
            userData.find({'_id': decode.id }).then(c => {
                req.user = c;
                next();
            }).catch(err => req.user = 'undefined');
        });
    }
    else { req.user = 'undefined'; next(); }
}

module.exports = verifyToken;
