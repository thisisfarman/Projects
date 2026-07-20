const mongoose=require('mongoose');
mongoose.connect("mongodb://127.0.0.1:27017/testapp");
const userss=mongoose.Schema({
    title:String,
    content:String
})
module.exports=mongoose.model("user",userss);