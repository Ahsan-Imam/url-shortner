const mongoose=require('mongoose');

const UrlSchema= new mongoose.Schema({
    Shortid:{
        type:String,
        required: true,
        unique: true
    },
    redirectUrl: {
        type:String,
        required: true
    },
    visitHistory: [{ timestamp: { type: Number } }],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true
    },
},
{
    timestamps: true
})

const Url = mongoose.model('Url',UrlSchema);
module.exports = Url;