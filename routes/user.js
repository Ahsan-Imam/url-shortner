const express=require('express');
const {handleSignup,handleLogin}=require('../controlers/user')

const router=express.Router();

router.post('/',handleSignup);
router.post('/login',handleLogin)

module.exports=router;