const addTeamModel = require("../model/team");
const addTournamentModel = require("../model/tournament");
require("dotenv").config();

const addTeam = async (req, res) => {
  try {
    
    const { teamName, cityName, tournamentId } = req.body;

    const registredUser = await addTeamModel.create({
      teamName,
      cityName,
      tournamentId: tournamentId,
      createdByID: tournamentId,
      createdByEmail: req.user.email,
      createdByID: req.user._id,
    });

    const updatedTournament = await addTournamentModel.findByIdAndUpdate(
      tournamentId,
      { $push: { teams: registredUser._id } },
      { new: true }
    );

    return res.json({
      success: true,
      msg: "Team Added",
    });

  } catch (error) {

    console.log(error);
    return res.json({
      success: false,
      msg: "Something Went Wrong",
    });

  }
};

const getMyTeams = async (req, res) => {
  try {

    const { tournamentId } = req.query;
    const data = await addTeamModel.find({ tournamentId : tournamentId });

    res.json({
      success: true,
      msg: "Data Sent",
      result: data,
    });

  } catch (error) {

    return res.json({
      success: false,
      msg: "Something Went Wrong",

    });
  }
};



const deleteTeam = async (req,res)=>{
  try {
    const {id} = req.body;
    console.log(id)
    const data = await addTeamModel.findOne({_id:id});
   if(!data){
    return  res.json({
      success: false,
      msg:"Tournament Not Found"
    });
   }

   if(!data.matchesPlayed.length == 0){
    console.log(data.teams)
    return res.json({
      success: false,
      msg:"Can't Delete Tournament Wich Has played Match",
    });
  }
    const allTournament = await addTeamModel.deleteOne({_id:id});
    return res.json({
      success: true,
      msg:"Tournament Deleated",
    });
  } catch (error) {
    console.log(error)
    return  res.json({
      success: false,
      msg:"Something Went Wrong"
    });
  }
}

module.exports = { addTeam, getMyTeams ,deleteTeam };
