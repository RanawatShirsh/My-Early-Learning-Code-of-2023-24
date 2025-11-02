const mongoose = require('mongoose');
const db = require('config').get('mongoURI');

module.exports = async () => {
    try {
        await mongoose.connect(db);
        console.log('DB Connected');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
}


//  const mongoose    = require('mongoose');
//  const config      = require('config');
//  const db          = config.get('mongoURI');
//  const connectDB   = async () => {
//     try{
//         mongoose.set("strictQuery", true);
//         await mongoose.connect(db,{
//             useNewUrlParser:true,
//             useUnifiedTopology:true,
//             family:4
//         });
//         console.log("Connect to DB");
//     }
//     catch(ex){
//         console.log(ex.message);// ex.message -> human language mai samjhne ke liye //
//         process.exit(1);// .exit(1) ya exit(true) -> immidiate close krne ke liye //
//     }
//  };
//  module.exports = connectDB;

//  ---------------------- 1st ---------------------

// const mongoose = require('mongoose');
// const db = require('config').get('mongoURI');

// const connectDB = async () => {
//     try {
//         await mongoose.connect(db);
//         console.log("DB Connected");
//     } catch (error) {
//         console.error(error.message);
//         process.exit(1);
//     }
// }
// module.exports = connectDB;

//  ---------------------- 2nd ---------------------

// const mongoose = require('mongoose');
// const db = require('config').get('mongoURI');

// module.exports = async () => {
    //     try {
//         await mongoose.connect(db);
//         console.log("DB Connected");
//     } catch (err) {
    //         console.error(err.message);
//         process.exit(1);
//     }
// };

//  ---------------------- 3rd ---------------------

// const mongoose = require('mongoose');
// const connectDB = async () => {
//     try {
//         await mongoose.connect(require('config').get('mongoURI'), { useNewUrlParser: true, useUnifiedTopology: true, family: 4 });
//         console.log("Connected to DB");
//     } catch (err) {
//         console.error(err.message);
//         process.exit(1);
//     }
// };
// module.exports = connectDB;
