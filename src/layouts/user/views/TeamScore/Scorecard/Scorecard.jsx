import React from 'react';
import './Scorecard.css';



// Sample player data
const samplePlayers = [
  { name: 'Player 1', runs: 60, balls: 30, fours: 5, sixes: 1 },
  { name: 'Player 2', runs: 30, balls: 20, fours: 3, sixes: 0 },
  { name: 'Player 3', runs: 20, balls: 15, fours: 1, sixes: 0 },
  { name: 'Player 4', runs: 10, balls: 20, fours: 3, sixes: 0 },
  { name: 'Player 5', runs: 234, balls: 115, fours: 15, sixes: 10 },
];

const bowlerPlayers = [
  { name: 'Player 1', overs: 60, m: 30, runs: 500, w: 1 },
  { name: 'Player 2', overs: 50, m: 30, runs: 50, w: 1 },
  { name: 'Player 3', overs: 40, m: 20, runs: 175, w: 1 },
  { name: 'Player 4', overs: 30, m: 10, runs: 115, w: 1 },
  { name: 'Player 5', overs: 20, m: 0, runs: 200, w: 1 },
];


// Calculate strike rate for each player
const updatedSamplePlayersData = samplePlayers.map(player => ({
  ...player,
  strikeRate: ((player.runs / player.balls) * 100).toFixed(2)
}));

const updatedBowlerPlayersData = bowlerPlayers.map((bowler) => ({
  ...bowler,
  economy: (bowler.runs / bowler.overs).toFixed(2), // Calculate economy and fix to 2 decimal places
}));

const Scorecard = ({ score }) => {
  return (
    <div className="score-card">
     
      <h2 className="team-name">{score.currentBattingTeam.teamName}</h2>
      <table className="player-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Runs</th>
            <th>Balls</th>
            <th>Fours</th>
            <th>Sixes</th>
            <th>Strike Rate</th>
          </tr>
        </thead>

        <tbody>
          {Object.keys(score[score.currentBattingTeam.teamID]).map((player, index) => (
            <tr key={index}>
              <td>{score[score.currentBattingTeam.teamID][player].playerName}</td>
              <td>{score[score.currentBattingTeam.teamID][player].totalRun}</td>
              <td>{score[score.currentBattingTeam.teamID][player].totalBallPlayed}</td>
              <td>{score[score.currentBattingTeam.teamID][player].total4}</td>
              <td>{score[score.currentBattingTeam.teamID][player].total6}</td>
              <td>{((score[score.currentBattingTeam.teamID][
                [player]
              ].totalRun / score[score.currentBattingTeam.teamID][
                [player]
              ].totalBallPlayed) * 100).toFixed(0)}</td>
            </tr>
          ))}
        </tbody>

      </table>
      <br></br>
      <table className="player-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Overs</th>
            <th>Runs</th>
            <th>Wickets</th>
            <th>Eco</th>
          </tr>
        </thead>

        <tbody>
          {Object.keys(score[score.currentBattingTeam.teamID]).map((player, index) => (
            <>
              {
                ( score[score.currentBattingTeam.teamID][player].totalOver) ? (
                  <tr>
                    <td>{score[score.currentBattingTeam.teamID][player].playerName}</td>
                    <td>{score[score.currentBattingTeam.teamID][player].totalOver}</td>
                    <td>{score[score.currentBattingTeam.teamID][player].totalRunGiven}</td>
                    <td>{score[score.currentBattingTeam.teamID][player].totalWicket}</td>
                    {
                      score[score.currentBattingTeam.teamID][
                       player
                      ].totalOver === 0 ? (<td>0</td>) : (<td>{(score[score.currentBattingTeam.teamID][
                        player
                      ].totalRunGiven / score[score.currentBattingTeam.teamID][
                        player
                      ].totalOver).toFixed(0)}</td>)
                    }
                  </tr>):(<></>)
              }
            </>
          ))}
        </tbody>
      </table>

      <h2 className="team-name">{score.currentBowlingTeam.teamName}</h2>
      <table className="player-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Runs</th>
            <th>Balls</th>
            <th>Fours</th>
            <th>Sixes</th>
            <th>Strike Rate</th>
          </tr>
        </thead>
        {/* <tbody>
          {updatedSamplePlayersData && updatedSamplePlayersData.map((player, index) => (
            <tr key={index}>
              <td>{player.name}</td>
              <td>{player.runs}</td>
              <td>{player.balls}</td>
              <td>{player.fours}</td>
              <td>{player.sixes}</td>
              <td>{player.strikeRate}</td>
            </tr>
          ))}
        </tbody> */}

        <tbody>
          {Object.keys(score[score.currentBowlingTeam.teamID]).map((player, index) => (
            <tr key={index}>
              <td>{score[score.currentBowlingTeam.teamID][player].playerName}</td>
              <td>{score[score.currentBowlingTeam.teamID][player].totalRun}</td>
              <td>{score[score.currentBowlingTeam.teamID][player].totalBallPlayed}</td>
              <td>{score[score.currentBowlingTeam.teamID][player].total4}</td>
              <td>{score[score.currentBowlingTeam.teamID][player].total6}</td>
              <td>{((score[score.currentBowlingTeam.teamID][
                [player]
              ].totalRun / score[score.currentBowlingTeam.teamID][
                [player]
              ].totalBallPlayed) * 100).toFixed(0)}</td>
            </tr>
          ))}
        </tbody>

      </table>
      <br></br>
      <table className="player-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Overs</th>
            <th>Runs</th>
            <th>Wickets</th>
            <th>Eco</th>
          </tr>
        </thead>
        {/* <tbody>
          {updatedBowlerPlayersData && updatedBowlerPlayersData.map((player, index) => (
            <tr key={index}>
              <td>{player.name}</td>
              <td>{player.overs}</td>
              <td>{player.runs}</td>
              <td>{player.w}</td>
              <td>{player.economy}</td>
            </tr>
          ))}
        </tbody> */}

        <tbody>
          {Object.keys(score[score.currentBowlingTeam.teamID]).map((player, index) => (
            <>
              {
                (score[score.currentBowlingTeam.teamID][player].totalOver) ? (
                  <tr key={index}>
                    <td>{score[score.currentBowlingTeam.teamID][player].playerName}</td>
                    <td>{score[score.currentBowlingTeam.teamID][player].totalOver}</td>
                    <td>{score[score.currentBowlingTeam.teamID][player].totalRunGiven}</td>
                    <td>{score[score.currentBowlingTeam.teamID][player].totalWicket}</td>
                    {
                      score[score.currentBowlingTeam.teamID][
                        player
                      ].totalOver === 0 ? (<td>0</td>) : (<td>{(score[score.currentBowlingTeam.teamID][
                        player
                      ].totalRunGiven / score[score.currentBowlingTeam.teamID][
                        player
                      ].totalOver).toFixed(0)}</td>)
                    }
                  </tr>):(<></>)
              }
            </>
          ))}
        </tbody>

      </table>

      
    </div>
  );
}

export default Scorecard;
