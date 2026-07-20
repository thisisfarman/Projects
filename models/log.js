const mongoose=require('mongoose');
const log=mongoose.Schema({
    name:String,
    email:String,
    password:String
})
module.exports=mongoose.model('login',log);