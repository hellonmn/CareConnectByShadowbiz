const mongoose = require('mongoose');
require('dotenv').config();

const mongo_url = process.env.MONGODB_URL;

console.log(mongo_url);
mongoose.connect(mongo_url).then(()=>{
  console.log('mongodb connected successfully...')
}).catch((err)=>{
  console.log("database connection error",err.message )
});