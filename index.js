const express=require('express');
const cookieParser = require("cookie-parser");
const urlRoute= require('./routes/url')
const Url = require('./models/url');
const {restrictToLoggedinUserOnly,checkAuth}=require('./middleware/auth')
const userRoute=require('./routes/user')
const {connectToMongoDb}=require('./connect');
const staticroute=require('./routes/static_routes');
require('dotenv').config();


const path=require("path");
const app=express();
const port=8001;
const database_url=process.env.database_url;

app.use(cookieParser());

connectToMongoDb(database_url).then(()=>{
    console.log("connected to mongodb")
});

app.set('view engine','ejs');
app.set('views',path.resolve('./views'))


app.use(express.json());
app.use(express.static("public"));
app.use(express.urlencoded({extended: false}));


app.use("/url",restrictToLoggedinUserOnly,urlRoute);
app.use('/user',userRoute);
app.use('/',checkAuth,staticroute);


app.get('/url/:Shortid', async (req, res) => {
    const shortid = req.params.Shortid;

    const entry = await Url.findOneAndUpdate(
        { Shortid: shortid },   
        {
            $push: {
                visitHistory: { timestamp: Date.now() }
            }
        },
        { new: true }
    );

    res.redirect(entry.redirectUrl);
});
app.listen(port,()=>{console.log(`server is working on port :${port}`)});