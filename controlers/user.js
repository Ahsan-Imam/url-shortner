const{setUser,getUser}=require('../service/auth')
const User=require('../models/user')

async function handleSignup(req,res) {
    const {name,email,password}=req.body;
    await User.create({
        name,
        email,
        password
    });
    return res.redirect('/');
}
async function handleLogin(req,res) {
    const {email,password}=req.body;
    const user=await User.findOne({email,password});

    if(!user){
        return res.redirect('/login',{
        });
    }
    const token= setUser(user);

    res.cookie("uid",token,{
    httpOnly: true
  });

    return res.redirect('/');

}
module.exports={handleSignup,handleLogin};