const shortid = require('shortid');
const Url = require('../models/url');

async function handleGeneratenewshortURL(req, res) {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'Please enter a URL' });
    }

    const shortId = shortid.generate(); 

    await Url.create({
        Shortid:shortId,
        redirectUrl: url,
        visitHistory: [],
        createdBy: req.user._id,
    });
    return res.render('home',
        {
            id: shortId
        }
    );
}
async function handleanalyticsUrl(req,res){
    const Shortid=req.params.shortid;
    const result= await Url.findOne({Shortid});
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    })
}

module.exports = {
    handleGeneratenewshortURL,
    handleanalyticsUrl,
};
