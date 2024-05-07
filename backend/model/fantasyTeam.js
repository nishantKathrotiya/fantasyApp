const mongoose = require("mongoose");

const fantasyteamSchema = new mongoose.Schema({
  contestID: {
    type: mongoose.Schema.Types.ObjectId,
  },
  matchID: {
    type: mongoose.Schema.Types.ObjectId,
  },
  player: [
    {
      _id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "player",
      },
      playerName: {
        type: String,
      },
    },
  ],
});

module.exports = mongoose.model("fantsyTeam", fantasyteamSchema);
