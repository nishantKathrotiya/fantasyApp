const addTournamentMode = require("../model/tournament");
require("dotenv").config();

const findMyTournamnet = async (req, res) => {
  try {
    const { tournamentID } = req.query;
    if (!tournamentID) {
      return res.json({
        success: false,
        msg: "Data Missing",
      });
    }
    const data = await addTournamentMode.findById(tournamentID);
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

const editTournament = async (req, res) => {
  try {
    const { data,tournamentID } = req.body;
    if (!data || !tournamentID) {
      return res.json({
        success: false,
        msg: "Data Missing",
      });
    }
    const {
        tournamentName,
        cityName,
        mobileNumber,
        organiserName,
        startDate,
        lastDate,
      } = data;

      const registredUser = await addTournamentMode.findByIdAndUpdate(tournamentID,{
        tournamentName,
        cityName,
        mobileNumber,
        organiserName,
        startDate,
        lastDate,
      });
  
      return res.json({
        success: true,
        msg:"Tournament Updated"
      });


  } catch (error) {

    return res.json({
      success: false,
      msg: "Something Went Wrong",
    });

  }
};


const addTournament = async (req, res) => {
    try {
      const {
        tournamentName,
        cityName,
        mobileNumber,
        organiserName,
        startDate,
        lastDate,
      } = req.body;
  
      const registredUser = await addTournamentMode.create({
        tournamentName,
        cityName,
        mobileNumber,
        organiserName,
        startDate,
        lastDate,
        ownerEmail:req.user.email,
        userId:req.user._id
      });
  
      return res.json({
        success: true,
        msg:"Tournament Created"
      });
    } catch (error) {
      return  res.json({
        success: false,
        msg:"Something Went Wrong"
      });
    }
  };

module.exports = { findMyTournamnet, editTournament };
