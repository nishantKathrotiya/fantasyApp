const express= require("express");
const router= express.Router();


const {createUserTeam , joinTheContest ,findContest,findUsersContest} = require("../controller/Contest"); 
const {isLoggedin} = require("../middleware/AuthMiddleware");

router.post('/registerfantasyteam',isLoggedin,createUserTeam);
router.post('/joincontest',isLoggedin,joinTheContest);
router.get('/findcontest',findContest)
router.get('/finduserscontest',isLoggedin,findUsersContest)
module.exports = router;