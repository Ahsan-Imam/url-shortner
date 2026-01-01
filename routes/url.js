const express= require('express');
const { handleGeneratenewshortURL ,handleanalyticsUrl } = require('../controlers/urlhandler');
const router=express.Router();
router.post("/",handleGeneratenewshortURL);
router.get('/analytics/:shortid',handleanalyticsUrl);
module.exports= router;