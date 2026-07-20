const express=require('express');
const app=express();
const path=require('path');
const usersss=require('./models/user');
const logg=require('./models/log');
const bcrypt=require('bcrypt');
app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
const session = require("express-session");
app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false
}));
app.get('/',function(req,res){
    if(!req.session.userId){
        
        return res.redirect('/login');
    }
    res.render('index');

})



app.get('/read',async function(req,res){
    let us=await usersss.find();
    res.render('read',{us:us});
})
app.post('/create',async function(req,res){
    
    let {title,content}=req.body;
    await usersss.create({
        title,
        content

    })
    res.redirect('/read');


})
app.get('/delete/:id',async function(req,res){
    await usersss.findOneAndDelete({_id:req.params.id})
    res.redirect('/read');
})
app.get('/edit/:id',async function(req,res){
    let note=await usersss.findById({_id:req.params.id});
    res.render('edit',{note:note});
})
app.post('/update/:id',async function(req,res){
    let {title,content}=req.body;
    await usersss.findByIdAndUpdate(req.params.id,{
        title,
        content
    })
    res.redirect('/read');
})
app.get('/register',function(req,res){
    res.render('register');
})
app.post('/register',async function(req,res){
    let {name,email,password}=req.body;
    let consist= await logg.findOne({name});
    if(consist) return res.send("user already exists");
    const hashedpass= await bcrypt.hash(password,10);
    await logg.create({
        name,
        email,
        password:hashedpass
    })
    res.redirect('/login');

})
app.get('/login',function(req,res){
    res.render('login');
})
app.post('/login',async function(req,res){
    let {name,password}=req.body;
    const user=await logg.findOne({name});
    if(!user)return res.send("username not exist");
    const pass_check=await bcrypt.compare(password,user.password);
    if(pass_check)
    {
       
        req.session.userId=user._id;
        res.redirect('/');
    }
    else
    {
        res.send("no");
    }
})
app.get('/logout',function(req,res){
    req.session.destroy(function(err)
{
    if(err) res.send("there is error in logout");
    return res.redirect('/login');
})
})
app.listen(3000);