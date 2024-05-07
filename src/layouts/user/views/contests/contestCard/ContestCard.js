import React from 'react'

const ContestCard = ({data,time}) => {
  return (
        <div className="contestMatchBox_22">
            <div class="parallelogram-container">
              <div class="parallelogram-left">
                <p>{data.tournamentName}</p>
              </div>
              <div class="parallelogram-right">
                <p>{data.status}</p>
              </div>
            </div>
            <div className="relTest">
              <div>{data.teamAName}</div>
              <div>{time(data.matchTime) }</div>
              <div>{data.teamBName}</div>
            </div>
            <div className="relTest2">
              <div>{data.city},  {data.ground}</div>
            </div>
          </div>
  )
}

export default ContestCard