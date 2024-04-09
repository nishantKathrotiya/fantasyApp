import React, { useState } from "react";
import "./Caught.css";
import { NavLink } from "react-router-dom";

const Caught = ({
  score,
  setView,
  battingPlayer,
  setStriker,
  striker,
  nonStriker,
  halfHandler,
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const handlePlayerSelection = (playerID) => {
    setSelectedPlayer(playerID);
  };

  const availablePlayers = Object.keys(
    score[score.currentBattingTeam.teamID]
  ).filter((playerID) => {
    const shouldExclude =
      playerID === score.currentStrikerID ||
      playerID === score.currentNonStrikerID ||
      score[score.currentBattingTeam.teamID][playerID].isOut;
    return !shouldExclude;
  });

  availablePlayers.map((playerID) =>
    console.log(battingPlayer[playerID].isOut)
  );
  return (
    <div className="atBatsman-outer-box">
      <div className="atBatsman-inside-box">
        <p>Select Next Batsman</p>
        <div className="atBatsman-card-row">
          {score.currentWicket + 2 >=
          Object.keys(score[score.currentBattingTeam.teamID]).length ? (
            <div className="slection-test2">
             <h1> All Player are out</h1>
              <buttoun className="atBatsman-custom-button" onClick={halfHandler}>
                End This Half
              </buttoun>
            </div>
          ) : (
            <>
              {availablePlayers.length === 0 ? (
                <h1>No Data Found</h1>
              ) : (
               <div className="slection-test2">
                   <div className="slection-test">
                  {availablePlayers.map((playerID) => (
                    <div
                      className={`atBatsman-card ${
                        selectedPlayer === playerID ? "atBatsman-selected" : ""
                      }`}
                      onClick={() => handlePlayerSelection(playerID)}
                    >
                      {battingPlayer[playerID].playerName}
                    </div>
                  ))}
                </div>
                <div className="subBtnFullWidth">
                <button
                   className="atBatsman-custom-button"
                   disabled={!selectedPlayer}
                   onClick={() => {
                     setStriker(selectedPlayer);
                     setView(0);
                   }}
                 >
                   Done
                 </button>
                </div>
               </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* btn goes here */}
      {/* <button
                    className="atBatsman-custom-button"
                    disabled={!selectedPlayer}
                    onClick={() => {
                      setStriker(selectedPlayer);
                      setView(0);
                    }}
                  >
                    Done
                  </button> */}
    </div>
  );
};

export default Caught;
