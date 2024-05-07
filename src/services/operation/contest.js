import { toast } from "react-toastify";
import { apiConnector } from "../connector";


export async function addFantasyTeam(setLoading,matchID,selectedPlayersArray,navigate) {
    setLoading(true);
    try {
        const response = await apiConnector("POST", "http://localhost:4000/admin/contest/registerfantasyteam", {
        matchID,
        selectedPlayersArray,
        });
        if (!response.data.success) {
        setLoading(false);
        throw new Error(response.data.msg);
        }
        if (response.data.success) {
        toast.success("Team Created");
        console.log(response.data)
        navigate(`/user/${matchID}/${response.data.id}/contestlist`);
        }
        setLoading(false);
    } catch (error) {
        setLoading(false);
        toast.error("Could not register match");
    }
}

export async function joinContest(setLoading , matchID , contestID , teamID, navigate){
    try{
        setLoading(true);
        const response = await apiConnector("POST", "http://localhost:4000/admin/contest/joincontest", {
            matchID , contestID , teamID
            });

            if (!response.data.success) {
            setLoading(false);
            throw new Error(response.data.msg);
            }

            if (response.data.success) {
            toast.success("Joined The Contest");
            console.log(response.data)
            navigate(`/user`);
            }

            setLoading(false);
    }catch(err){
        setLoading(false);
        console.log(err)
        toast.error("Could not able to jkoin the contest");
    }
}



export async function findMyContest(setLoading,setMyContest){
    try{

        setLoading(true);
        const response = await apiConnector("GET", `http://localhost:4000/admin/contest/finduserscontest`);

            if (!response.data.success) {
                setLoading(false);
                throw new Error(response.data.msg);
            }

            if (response.data.success) {
                toast.success("Contest Details Found");
                const updatedData = response.data.data.map(item => item.matchID);
                console.log(updatedData)
                setMyContest(updatedData);
            }

            setLoading(false);
    }catch(err){

        setLoading(false);
        console.log(err)
        toast.error("Could not able to jkoin the contest");

    }
}