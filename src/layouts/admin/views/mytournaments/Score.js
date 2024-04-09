import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import { toast } from "react-toastify";

import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { BiCricketBall } from "react-icons/bi";

import Selectbat from "./Selectbat";
import Noball from "./Noball";
import Out from "./Out";
import Caught from "./Caught";
import Choosing from "./Choosing";
import Selectbatsman from "./Selectbatsman";
import Strike from "./Strike";
import { MdOutlineSportsCricket, MdSportsCricket, MdWidthWide } from "react-icons/md";
import { findScore } from "../../../../services/operation/score";
import { setMatch, setScore } from "../../../../slices/matchScore";
import Selectbowl from "./Selectbowl";

import "./Score.css";

const Score = ({ match }) => {
  const dispatch = useDispatch();

  const { score } = useSelector((state) => state.matchScore);

  const [view, setView] = useState(0);
  const [socket, setSocket] = useState(null);
  const [userData, setUserData] = useState({});
  const [striker, setStriker] = useState(null);
  const [bowler, setBowler] = useState(null);
  const [loading, setLoading] = useState(false);
  const [nonStriker, setNonStriker] = useState(null);
  const [battingPlayer, setBattingPlayer] = useState(null);
  const [bowlingPlayer, setBowlingPlayer] = useState(null);

  const connectSocket = () => {
    const newSocket = io(`http://localhost:4000`);
    setSocket(newSocket);

    newSocket.emit("joinRoom", match.scoreID);
    newSocket.on("6ballCompleate", (updatedMatch) => {
      if(match.noOfOvers <= updatedMatch.currentOver +1){
         toast.warning("All Overs Completed")
      }else{
        setView(1);
      }
    });

    newSocket.on("scoreUpdated", (updatedMatch) => {
      dispatch(setScore(updatedMatch));
    });
    newSocket.on("inningComplted",(updatedMatch)=>{
      dispatch(setScore(updatedMatch.stage1));
      dispatch(setMatch(updatedMatch.stage2));
      console.log(updatedMatch)
    })
    newSocket.on('matchComplted',(updatedMatch)=>{
      dispatch(setMatch(updatedMatch))
    })

    toast.success("Connected");
  };

  useEffect(() => {
    dispatch(
      findScore(
        match.scoreID,
        match,
        setLoading,
        setBowlingPlayer,
        setBattingPlayer
      )
    );
    connectSocket();
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (!socket) return;
    return () => {
      socket.off("dataUpdated");
    };
  }, [socket]);

  const checkTarget = () => {
    if (score.currentRun >= score.inning1.scored + 1) {
      return true;
    } else {
      return false;
    }
  };

  
  const update1Run = () => {
    if (score.currentInning == "inning2") {
      if (checkTarget()) {
        return toast.warning("Scored Complete");
      }
    }
    if (score.currentBall >= 6) {
      return toast.warning("Change Over");
    }
    socket.emit("update1", score);
  };

  const update0Run = () => {
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if (score.currentBall >= 6) {
      return toast.warning("Change Over");
    }
    socket.emit("update0", score);
  };

  const update2Run = () => {
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if (score.currentBall >= 6) {
      return toast.warning("Change Over");
    }
    socket.emit("update2", score);
  };

  const update3Run = () => {
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if (score.currentBall >= 6) {
      return toast.warning("Change Over");
    }
    socket.emit("update3", score);
  };

  const update4Run = () => {
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if (score.currentBall >= 6) {
      return toast.warning("Change Over");
    }
    socket.emit("update4", score);
  };

  const update6Run = () => {
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if (score.currentBall >= 6) {
      return toast.warning("Change Over");
    }
    socket.emit("update6", score);
  };

  const updateOver = (selectedPlayer) => {
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    socket.emit("changeOver", { score: score, bowlerID: selectedPlayer });
  };

  const wide = () => {
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if (score.currentBall >= 6) {
      return toast.warning("Change Over");
    }
    socket.emit("wide", score);
  };

  const noBallHandler = (run)=>{
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    socket.emit('noBall',{score:score , run:run+1});
  }
  const byeHandler = (run)=>{
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    socket.emit('byeball',{score:score , run:run});
  }

  const undoHandler = ()=>{
    if (score.over.length ==0 ) {
      return toast.warning("Can't undo after new Over Starting");
    }
    socket.emit("undo",score);
  }

  const caughtOut = (playerID)=>{
    
    if (score.currentBall >=6 ) {
      return toast.warning("Change The Over");
    }
    if(score.currentOver === match.noOfOvers){
      return toast.warning("Over Complted")
    }
    if(score.currentWicket === score.over.length -1){
      return toast.warning("All Player Out")
    }
    toast.success(`Event Emitted ${playerID}`)
    socket.emit("caughtOut",({score:score , newPlayer:playerID}))
  }


  const handleFirstHalf = ()=>{
    let totalPlayerLength = Object.keys(score[score.currentBattingTeam.teamID]).length;
    if(score.currentWicket === totalPlayerLength-1 || match.noOfOvers===score.currentOver+1){
      socket.emit("endHalf",(score));
    }else{
      return toast.warning("Wait For Complet Over or All player Got Out")
    }
  }

  const hadleEndMatch = ()=>{
    let totalPlayerLength = Object.keys(score[score.currentBattingTeam.teamID]).length;
      if(checkTarget()  || score.currentWicket === totalPlayerLength-1 || match.noOfOvers===score.currentOver+1){
        socket.emit('endMatch',score)
        return toast.warning("Scored Complted")
      }else{
        return toast.warning("Scored Remainning")
      }
  }
  const halfHandler = ()=>{
    socket.emit("endHalf",(score));
  }
  const endHandler = ()=>{
    console.log("End Handler Called")
  }


  const noBallPopUpHandler = ()=>{
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if(score.currentBall>=6){
      return toast.warning("Change Over")
    }
    setView(2)
  }
  const byBallPopUpHandler = ()=>{
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if(score.currentBall>=6){
      return toast.warning("Change Over")
    }
    setView(3)
  }
  const legByePopUpHandler = ()=>{
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if(score.currentBall>=6){
      return toast.warning("Change Over")
    }
    setView(4)
  }


  const outPopUpHandler = ()=>{
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }
    if(score.currentBall>=6){
      return toast.warning("Change Over")
    }
    let totalPlayerLength = Object.keys(score[score.currentBattingTeam.teamID]).length;
    if(score.currentWicket === totalPlayerLength-1){
      return toast.warning("All Player Out")
    }
    setView(5)
  }

  const handelOver = () => {
  
    if(score.currentInning=="inning2"){
      if(checkTarget()){
        return toast.warning("Scored Complete")
      }
     }

    //Check The Size of Over Object if it is six then change The Over
    if (
      score.currentBall >= 6 &&
      score.currentOver >= 0 &&
      view === 0 &&
      score.over.length >= 6 &&
      !(score.currentOver+1 >= match.noOfOvers)
    ) {
      setView(1);
    }else if(score.currentOver + 1 >= match.noOfOvers){
      console.log(score.currentOver + 1 <= match.noOfOvers)
      toast.warning("All Overs Complted")
    } else {
      toast.warning("Wait For Over to Complete");
    }
  };

  return (
    <>
      {loading ? (
        <>Loading</>
      ) : (
        <>
          {score && bowlingPlayer ? (
            <>
              {view === 0 && (
                <div className="protector">
                  <div className="Outer-box">
                    <div className="tempAtSCore">
                      <div className="score">
                        <div className="div1">
                          <div className="first">
                            {score.currentRun}/{score.currentWicket}
                            <span className="second">
                              ({score.currentOver}.{score.currentBall}/
                              {match.noOfOvers})
                            </span>
                          </div>
                        </div>
                        <div className="div2">
                          <div className="subdiv1">
                            <h5>
                              <MdSportsCricket className="icin" />
                            </h5>
                            <div className="vivek">
                              {
                                score[score.currentBattingTeam.teamID][
                                  score.currentStrikerID
                                ].playerName
                              }
                              <h4 className="vivek">
                                {
                                  score[score.currentBattingTeam.teamID][
                                    score.currentStrikerID
                                  ].totalRun
                                }
                                (
                                {
                                  score[score.currentBattingTeam.teamID][
                                    score.currentStrikerID
                                  ].totalBallPlayed
                                }
                                )
                              </h4>
                            </div>
                          </div>
                          <div className="subdiv1">
                            <h5>
                              <MdOutlineSportsCricket className="icin" />
                            </h5>
                            <div className="vivek">
                              {
                                score[score.currentBattingTeam.teamID][
                                  score.currentNonStrikerID
                                ].playerName
                              }
                              <h4 className="vivek">
                                {
                                  score[score.currentBattingTeam.teamID][
                                    score.currentNonStrikerID
                                  ].totalRun
                                }
                                (
                                {
                                  score[score.currentBattingTeam.teamID][
                                    score.currentNonStrikerID
                                  ].totalBallPlayed
                                }
                                )
                              </h4>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bowl">
                        <div className="bowlerName">
                          <BiCricketBall />
                          <span className="Rikin">
                            {bowlingPlayer[score.currentBowlerID].playerName}
                          </span>
                        </div>
                        <div className="main_18">
                          <div className="main_18_inner">
                            {/* <div className="round">
                              1 <div>nb</div>
                            </div> */}

                            {score.over.length === 0 ? (
                              <>Wait For Ball</>
                            ) : (
                              <>
                                {score.over.map((data) => (
                                  <div className="round">
                                    {data.runScored} 
                                  </div>
                                ))}
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      {
                        score.currentInning=="inning2"&& (<h4 className="textBlack">Target : {score.inning1.scored +1}</h4>)
                      } 
                    </div>

                    <div className="temp2Score">
                      <div className="grid">
                        <div className="score1button_18" onClick={update0Run}>
                          <button className="scorebutton_18">0</button>
                        </div>
                        <div className="score1button_18" onClick={update1Run}>
                          <button className="scorebutton_18">1</button>
                        </div>
                        <div className="score1button_18" onClick={update2Run}>
                          <button className="scorebutton_18">2</button>
                        </div>
                        <div className="score1button_18" onClick={undoHandler}>
                          <button className="scorebutton_18">UNDO</button>
                        </div>
                        <div className="score1button_18" onClick={update3Run}>
                          <button className="scorebutton_18">3</button>
                        </div>
                        <div className="score1button_18" onClick={update4Run}>
                          <button className="scorebutton_18">4</button>
                        </div>
                        <div className="score1button_18" onClick={update6Run}>
                          <button className="scorebutton_18">6</button>
                        </div>
                        <div
                          className="score1button_18"
                          onClick={outPopUpHandler}
                        >
                            <button className="scorebutton_18">OUT</button>
                        </div>
                        <div className="score1button_18" onClick={wide}>
                          <button className="scorebutton_18">WD</button>
                        </div>
                        <div
                          className="score1button_18"
                          onClick={noBallPopUpHandler}
                        >
                          <button className="scorebutton_18">NB</button>
                        </div>
                        <div
                          className="score1button_18"
                          onClick={byBallPopUpHandler}
                        >
                          <button className="scorebutton_18">BYE</button>
                        </div>
                        <div
                          className="score1button_18"
                          onClick={legByePopUpHandler}
                        >
                          <button className="scorebutton_18">LEG BYE</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="atScoreBtnContainer">
                    <button onClick={handelOver}>End Over</button>
                    {
                      score.currentInning=="inning1" ? 
                      (<button onClick={handleFirstHalf}>End this Half</button>) :  
                      (<button onClick={hadleEndMatch}>End Match</button>)
                    }
                  </div>
                </div>
              )}

              {
                //pass Event of Socket to handle Update Bowler Update Direct there
                view === 1 && (
                  <Selectbowl
                    score={score}
                    updateOver={updateOver}
                    setView={setView}
                    bowlingPlayer={bowlingPlayer}
                  />
                )
              }

              {view === 2 && (
                <Noball
                  string={"No Ball"}
                  noBallHandler={noBallHandler}
                  setView={setView}
                />
              )}
              {view === 3 && (
                <Noball
                  string={"Bye Ball"}
                  noBallHandler={byeHandler}
                  setView={setView}
                />
              )}
              {view === 4 && (
                <Noball
                  string={"Legbye Ball"}
                  noBallHandler={byeHandler}
                  setView={setView}
                />
              )}

              {view === 5 && (
                <Out
                  setView={setView}
                  score={score}
                  battingPlayer={battingPlayer}
                />
              )}

              {view === 6 && (
                <Selectbatsman
                  score={score}
                  setView={setView}
                  battingPlayer={battingPlayer}
                  setStriker={caughtOut}
                  striker={score.currentStrikerID}
                  nonStriker={score.currentNonStrikerID}
                  halfHandler={score.currentInning=="inning1" ? halfHandler : endHandler}
                />
              )}


              {view === 7 && <Strike />}

              {/* {view === 8 &&
                 <Choosing 
                 match={match}
                 dispatch={dispatch}
                 setView2={setView}/>
              } */}
            </>
          ) : (
            <>No Data Found</>
          )}
        </>
      )}
    </>
  );
};

export default Score;
