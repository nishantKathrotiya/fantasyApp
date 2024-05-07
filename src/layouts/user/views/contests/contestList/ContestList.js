import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiConnector } from "../../../../../services/connector";
import { joinContest } from "../../../../../services/operation/contest";

const ContestList = () => {
  const [contestData, setContestData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { matchID, teamID } = useParams();
  const navigate = useNavigate();

  const handleJoin = (id) => {
    const constestID = id;
    console.log("Joining The Contest", id);
    joinContest(setLoading, matchID, constestID, teamID, navigate);
  };

  useEffect(() => {
    const fetchContest = async () => {
      setLoading(true);
      try {
        const data2 = await apiConnector(
          "GET",
          `http://localhost:4000/admin/contest/findcontest?matchID=${matchID}`
        );
        setContestData(data2.data.data);
        console.log(data2.data.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchContest();
  }, []);

  return (
    <div className="form_main_22">
      <div className="filterBTnContainerAtContest_22">
        {/* Filter button container */}
      </div>
      {loading ? (
        <>Loading</>
      ) : (
        <>
          {contestData == null ? (
            <>No Data</>
          ) : (
            <>
              {contestData.map((data) => (
                <div className="contestMatchBox_22">
                  <div class="parallelogram-container">
                    <div class="parallelogram-left">
                      <p> {data.spotLeft} Spot Left</p>         
                    </div>
                    <div class="parallelogram-right">
                      <p>{data.totalSpot} Spot</p>
                    </div>
                  </div>
                  <div className="relTest">
                    <div>Win {data.winningAmount} RS</div>
                    <button
                      className="buttonAtContest btnActiveAtContest greenColorForJoin"
                      onClick={() => handleJoin(data._id)}
                    >
                      Rs. {data.price}
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ContestList;
