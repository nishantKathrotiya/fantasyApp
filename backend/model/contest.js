const mongoose = require("mongoose");

const contestSchema = new mongoose.Schema({
  matchID: {
    type: mongoose.Schema.Types.ObjectId,
  },
  tournamentID:{
    type: mongoose.Schema.Types.ObjectId,
  },
  price:{
    type:Number
  },
  winningAmount:{
    type:Number,
  },
  totalSpot:{
    type:Number,
  },
  spotLeft:{
    type:Number,
  },
  joinedUser:{
    userID:{
        type: mongoose.Schema.Types.ObjectId,
    },
    userName:{
      type:String,
    },
    teamID:{
        type: mongoose.Schema.Types.ObjectId,
    }
  },
  winner:{
    type: mongoose.Schema.Types.ObjectId,
  }
});

module.exports = mongoose.model("contest", contestSchema);
