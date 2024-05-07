const express = require("express");
const router = express.Router();

const {findMyTournamnet , editTournament} = require("../controller/Edit");

router.get("/findtournament",findMyTournamnet);
router.post("/tournament",editTournament);

module.exports = router;