import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { findAllMatch } from "../../../../services/operation/tournament";
import { findMyContest } from "../../../../services/operation/contest";
import ContestCard from "./contestCard/ContestCard";
import "./MyContest.css";

const MyContest = () => {
  const [match, setMatch] = useState([]);
  const [loading, setLoading] = useState(false);
  const [data2, setData2] = useState([]);
  const [filter, setFilter] = useState();
  const [mycontest, setMyContest] = useState([]);

  const time = (targetDate) => {
    const now = new Date();
    const target = new Date(targetDate);
    const difference = target - now;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

      if (days === 0) {
        if (hours === 0) {
          return `${minutes} minutes`;
        } else {
          return `${hours} hours and ${minutes} minutes`;
        }
      } else if (days === 1) {
        return "Tomorrow";
      } else {
        return `${days} days`;
      }
    } else {
      return "0M 0S";
    }
  };

  useEffect(() => {
    findAllMatch(setMatch, setLoading);
    findMyContest(setLoading, setMyContest);
    setFilter("Upcoming");
  }, []);

  const filteredMatches = match.filter((match) => match.status === filter);

  return (
    <div className="form_main_22">
      <div className="filterBTnContainerAtContest_22">
        <div className="innerFilter_22">
          <button
            className={
              filter === "Upcoming"
                ? "buttonAtContest btnActiveAtContest"
                : "buttonAtContest "
            }
            onClick={() => setFilter("Upcoming")}
          >
            Upcoming
          </button>
          <button
            className={
              filter === "Live"
                ? "buttonAtContest btnActiveAtContest"
                : "buttonAtContest "
            }
            onClick={() => setFilter("Live")}
          >
            Live
          </button>
          {/* <button className={filterVal==='completed'? ('buttonAtContest btnActiveAtContest') : ("buttonAtContest ")} onClick={()=>setFilter('completed')}>Completed</button> */}
        </div>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          {filteredMatches.map((data, index) => (
            <>
              {mycontest.includes(data._id) ? (
                
                <NavLink
                  to={`/user/wsdafd/${data._id}/joined`}
                  className="navlinkFixerAtContest"
                >
                  <ContestCard data={data} time={time} />
                </NavLink>

              ) : (
                <NavLink
                  to={`/user/contest/${data._id}/createTeam`}
                  className="navlinkFixerAtContest"
                >
                  <ContestCard data={data} time={time} />
                </NavLink>
              )}
            </>
          ))}
        </>
      )}
    </div>
  );
};

export default MyContest;
