import { toast } from "react-toastify";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { apiConnector } from "../../../../../services/connector";
import { addFantasyTeam } from "../../../../../services/operation/contest";
import "./CreateTeam.css";

const CreateTeam = () => {

  const { matchID } = useParams();
  const navigate = useNavigate();
  const [match,setMatch] = useState(null)
  const [loading, setLoading] = useState(false);
  const [playersTeam1, setPlayersTeam1] = useState([]);
  const [playersTeam2, setPlayersTeam2] = useState([]);
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  // const playersTeam1 = Array.from({ length: 15 }, (_, index) => ({ playerName: `Player ${index + 1}`, _id: `team1-${index}` }));
  // const playersTeam2 = Array.from({ length: 15 }, (_, index) => ({ playerName: `Player A${index + 1}`, _id: `team2-${index}` }));
  const handlePlayerSelect = (player) => {
    const index = selectedPlayers.findIndex(
      (selectedPlayer) => selectedPlayer._id === player._id
    );
    if (index === -1) {
      if (selectedPlayers.length < 11) {
        setSelectedPlayers([...selectedPlayers, { ...player }]);
      } else {
        toast.warning("You can only select up to 11 players");
      }
    } else {
      const updatedPlayers = selectedPlayers.filter(
        (selectedPlayer) => selectedPlayer._id !== player._id
      );
      setSelectedPlayers(updatedPlayers);
    }
  };

  const handleSave = () => {
    if (selectedPlayers.length < 11) {
      toast.warning("Please select at least 11 players");
    } else {
      const selectedPlayersArray = [];
      playersTeam1.forEach((player) => {
        if (
          selectedPlayers.find(
            (selectedPlayer) => selectedPlayer._id === player._id
          )
        ) {
          selectedPlayersArray.push(player);
        }
      });
      playersTeam2.forEach((player) => {
        if (
          selectedPlayers.find(
            (selectedPlayer) => selectedPlayer._id === player._id
          )
        ) {
          selectedPlayersArray.push(player);
        }
      });

      console.log("Selected players:", selectedPlayersArray);
      //call Service function
      addFantasyTeam(setLoading , matchID,selectedPlayers,navigate);

      //toast.success("Selected players saved successfully");

      // Reset selectedPlayers after saving if needed
      setSelectedPlayers([]);
    }
  };

  async function findMyMatch() {
    const toastId = toast.loading("Loading");
    setLoading(true);
    try {
      const response = await apiConnector(
        "GET",
        `http://localhost:4000/admin/tournament/findmatch?matchid=${matchID}`,
        { matchID }
      );
      if (!response.data.success) {
        throw new Error(response.data.msg);
      }
      if (response.data.success) {
        console.log(response.data.data);
        setMatch(response.data.data)
        setPlayersTeam1(response.data.data.teamAplaying);
        setPlayersTeam2(response.data.data.teamBplaying);
        toast.success("Detail Found");
      }
    } catch (error) {
      console.log(error);
      toast.error("Couldn't Find MAtch");
    }
    toast.dismiss(toastId);
    setLoading(false);
  }

  useEffect(() => {
    findMyMatch();
  }, []);

  return (
    <div className="testClass_22">
      {playersTeam1.length == 0 && playersTeam2.length == 0 ? (
        <>No Data Found</>
      ) : (
        <>
          <div className="squad-container">
            <div className="team-section">
              <h2>{match.teamAName}</h2>
              <div className="players-list">
                {playersTeam1.map((player, index) => (
                  <div className="player" key={index}>
                    <input
                      type="checkbox"
                      id={`team1-${index}`}
                      className="customCheckBoxInput"
                      checked={selectedPlayers.some(
                        (selectedPlayer) => selectedPlayer._id === player._id
                      )}
                      onChange={() => handlePlayerSelect(player)}
                    />
                    <label
                      htmlFor={`team1-${index}`}
                      className="customCheckBoxWrapper"
                    >
                      <div className="customCheckBox">
                        <div className="inner">{player.playerName}</div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="team-section">
              <h2>{match.teamBName}</h2>
              <div className="players-list">
                {playersTeam2.map((player, index) => (
                  <div className="player" key={index}>
                    <input
                      type="checkbox"
                      id={`team2-${index}`}
                      className="customCheckBoxInput"
                      checked={selectedPlayers.some(
                        (selectedPlayer) => selectedPlayer._id === player._id
                      )}
                      onChange={() => handlePlayerSelect(player)}
                    />
                    <label
                      htmlFor={`team2-${index}`}
                      className="customCheckBoxWrapper"
                    >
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
            <button className="save-button" onClick={handleSave}>
              Save
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CreateTeam;
