const teamModel = require("../model/fantasyTeam");
const userModel = require("../model/userDetails");
const contestModel = require("../model/contest");
const contest = require("../model/contest");




const createUserTeam = async (req,res)=>{
    try{
        //First add Fantasy team and match ID with it
        //After that add matchId and TEam id To user
        const {matchID,selectedPlayersArray} = req.body;

        if(!matchID || !selectedPlayersArray){
            return res.send({
                success:false,
                msg:"Data Missing"
            });
        }

        const teamRespose =await teamModel.create({
            matchID:matchID,
            player:selectedPlayersArray
        });
        
        const tempData = {
                teamID: teamRespose._id,
                matchID: matchID
            };
        
        const updatedUser = await userModel.findByIdAndUpdate(req.user._id,{
            $push:{
                contest:tempData
            }
        });
        console.log(updatedUser);
        return res.send({
            success:true,
            id: teamRespose._id,
            msg:"You are on right path"
        })

    }catch(err){
        console.log(err)
        return res.send({
            success:false,
            msg:"Error at Creation team"
        });
    }
}

const joinTheContest = async (req,res)=>{
    try{

        //update Tem coolection and conrtest id
        //After that add Contest Id to user
        //than update Contest and add player and match id to contestId

        const {matchID , contestID , teamID} = req.body;

        if(!matchID || !contestID){
            return res.send({
                success:false,
                msg:"Data Missing"
            });
        };

        const tempData = {
            userID:req.user._id,
            userName:req.user.firstName,
            teamID:teamID,
        }

        const updatedContest = await contestModel.findByIdAndUpdate(contestID,{
            $push:{
                joinedUser: tempData
            },
            $inc:{
                spotLeft:-1
            }
        });

        const filter = {
            _id: req.user._id,
            'contest.matchID': matchID
        };
        
        const update = {
            $set: {
                'contest.$.contestID': contestID
            }
        };
        
        const options = {
            new: true
        };
        
        const updatedUser = await userModel.findOneAndUpdate(filter, update, options);
        
        
        

        const team = await teamModel.findByIdAndUpdate(teamID,{
            $set:{
                contestID:contestID
            }
        })
        console.log(updatedUser)
        console.log(contestID)
        return res.send({
            success:true,
            msg:"Joined Succesfully"
        })
        
    }catch(err){
        console.log(err)
        return res.send({
            success:false,
            msg:"Error at Creation team"
        })
    }
}

const findContest = async (req,res)=>{
    try{
        const {matchID} = req.query;
        if(!matchID ){
            return res.send({
                success:false,
                msg:"Data Missing"
            });
        }
        const data = await contestModel.find({matchID:matchID});
        return res.send({
            success:true,
            data:data
        })
    }catch(err){
        return res.send({
            success:false,
            msg:"Error at Creation team"
        })
    }
}

const findUsersContest = async (req,res)=>{

    try{
       const response = await userModel.findById({_id:req.user._id})
        console.log(response.contest);
        return res.send({
            success:true,
            data:response.contest
        })
    }catch(err){
        console.log(err);
        return res.send({
            success:false,
            msg:"Error at Creation team"
        })
    }
}


module.exports = {createUserTeam , joinTheContest ,findContest,findUsersContest};