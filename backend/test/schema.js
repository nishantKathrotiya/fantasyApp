const mongoose = require('mongoose');

const userLoginSchema = mongoose.Schema({
firstName:{
    type:String,
    require:true
},
email:{
    type:String,
    require:true
},
});

module.exports = mongoose.model('user',userLoginSchema);