import React, { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './TeamPlayers.css';

const TeamPlayer = ({match}) => {


  const data = {
    "_id": "66155b1ed790582a8b636966",
    "teamAName": "DIT",
    "teamBName": "DCSE",
    "teamAID": "66068993634449a51b8cbd8a",
    "teamBID": "6606899a634449a51b8cbd92",
    "noOfOvers": 5,
    "oversPerBowler": 3,
    "city": "Jangar",
    "ground": "charusat",
    "tournamentID": "66068987634449a51b8cbd7f",
    "matchTime": "2024-04-09T20:45:00.000Z",
    "stage": 4,
    "tossWinner": {
      "teamID": "66068993634449a51b8cbd8a",
      "teamName": "DIT",
      "elected": "Batting"
    },
    "tossString": "DIT won the toss and elected for Batting",
    "finalResult": "DIT won by 3 Run",
    "status": "completed",
    "createdByEmail": "dummy@example.com",
    "createdByID": "65ec220b83658f377701c45d",
    "teamAplaying": [
      { "playerName": "player1", "_id": "66155b34d790582a8b636a15" },
      { "playerName": "player2", "_id": "66155b34d790582a8b636a16" },
      { "playerName": "player3", "_id": "66155b34d790582a8b636a17" },
      { "playerName": "player4", "_id": "66155b34d790582a8b636a18" },
      { "playerName": "player9", "_id": "66155b34d790582a8b636a19" },
      { "playerName": "player10", "_id": "66155b34d790582a8b636a1a" },
      { "playerName": "player11", "_id": "66155b34d790582a8b636a1b" },
      { "playerName": "player12", "_id": "66155b34d790582a8b636a1c" },
      { "playerName": "player13", "_id": "66155b34d790582a8b636a1d" },
      { "playerName": "player14", "_id": "66155b34d790582a8b636a1e" },
      { "playerName": "player14", "_id": "66155b34d790582a8b636a1f" }
    ],
    "teamBplaying": [
      { "playerName": "player5", "_id": "66155b34d790582a8b636a20" },
      { "playerName": "player6", "_id": "66155b34d790582a8b636a21" },
      { "playerName": "player7", "_id": "66155b34d790582a8b636a22" },
      { "playerName": "player8", "_id": "66155b34d790582a8b636a23" },
      { "playerName": "player18", "_id": "66155b34d790582a8b636a24" },
      { "playerName": "player19", "_id": "66155b34d790582a8b636a25" },
      { "playerName": "player20", "_id": "66155b34d790582a8b636a26" },
      { "playerName": "player21", "_id": "66155b34d790582a8b636a27" },
      { "playerName": "player22", "_id": "66155b34d790582a8b636a28" },
      { "playerName": "player23", "_id": "66155b34d790582a8b636a29" },
      { "playerName": "player24", "_id": "66155b34d790582a8b636a2a" }
    ],
    "__v": 0,
    "scoreID": "66155b7ad790582a8b636b71"
  }
  
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  // const playersTeam1 = Array.from({ length: 15 }, (_, index) => ({ playerName: `Player ${index + 1}`, _id: `team1-${index}` }));
  // const playersTeam2 = Array.from({ length: 15 }, (_, index) => ({ playerName: `Player A${index + 1}`, _id: `team2-${index}` }));


  const playersTeam1 = data.teamAplaying
  const playersTeam2 = data.teamBplaying


  const handlePlayerSelect = (player) => {
    const index = selectedPlayers.findIndex(selectedPlayer => selectedPlayer._id === player._id);
    if (index === -1) {
      if (selectedPlayers.length < 11) {
        setSelectedPlayers([...selectedPlayers, { ...player }]);
      } else {
        toast.warning("You can only select up to 11 players");
      }
    } else {
      const updatedPlayers = selectedPlayers.filter(selectedPlayer => selectedPlayer._id !== player._id);
      setSelectedPlayers(updatedPlayers);
    }
  };

  const handleSave = () => {
    if(selectedPlayers.length < 11){
      toast.warning("Please select at least 11 players");
    } else {
      const selectedPlayersArray = [];

      playersTeam1.forEach(player => {
        if (selectedPlayers.find(selectedPlayer => selectedPlayer._id === player._id)) {
          selectedPlayersArray.push(player);
        }
      });

      playersTeam2.forEach(player => {
        if (selectedPlayers.find(selectedPlayer => selectedPlayer._id === player._id)) {
          selectedPlayersArray.push(player);
        }
      });

      console.log("Selected players:", selectedPlayersArray);

      toast.success("Selected players saved successfully");

      // Reset selectedPlayers after saving if needed
      setSelectedPlayers([]);
    }
  };

  return (
    <div className='testClass'>
      <div className="squad-container">
        <div className="team-section">
          <h2>Team 1</h2> 
          <div className="players-list">
            {playersTeam1.map((player, index) => (
              <div className="player" key={index}>
                <input
                  type="checkbox"
                  id={`team1-${index}`}
                  className="customCheckBoxInput"
                  checked={selectedPlayers.some(selectedPlayer => selectedPlayer._id === player._id)}
                  onChange={() => handlePlayerSelect(player)}
                />
                <label htmlFor={`team1-${index}`} className="customCheckBoxWrapper">
                  <div className="customCheckBox">
                    <div className="inner">{player.playerName}</div>
                  </div>
                </label>
              </div>
            ))}
          </div>
        </div>
        <div className="team-section">
          <h2>Team 2</h2>
          <div className="players-list">
            {playersTeam2.map((player, index) => (
              <div className="player" key={index}>
                <input
                  type="checkbox"
                  id={`team2-${index}`}
                  className="customCheckBoxInput"
                  checked={selectedPlayers.some(selectedPlayer => selectedPlayer._id === player._id)}
                  onChange={() => handlePlayerSelect(player)}
                />
                <label htmlFor={`team2-${index}`} className="customCheckBoxWrapper">
                  <div className="customCheckBox">
                    <div className="inner">{player.playerName}</div>
                  </div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="save-button-container">
        <button className="save-button" onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}

export default TeamPlayer;
