import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../../../../slices/profile";
import { toast } from 'react-toastify';
import "./Profile.css";
import {
  Input,
  Stack,
  InputGroup,
  InputLeftAddon,
  InputRightAddon,
  Button,
} from "@chakra-ui/react";
import { apiConnector } from "../../../../services/connector";

const Profile = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.profile);

  const [userDetails, setUserDetails] = useState({
    firstName: user.user.firstName,
    lastName: user.user.lastName,
  });

  const changeHandler = (e) => {
    setUserDetails({
      ...userDetails,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfileDetails = async () => {
    try {
      const response = await apiConnector("POST", "http://localhost:4000/auth/updateuser", { userDetails });
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      toast.success("Profile Updated");
      dispatch(setUser({ ...response.data.user }));
      localStorage.setItem("user", JSON.stringify(response.data.user));
    } catch (err) {
      console.log(err);
    }
  };



  return (
    <div className="centerDivs_22">
    <div className="form_main">
      <p className="heading">Profile :</p>
      <div className="inputContainer">
        <div className="widthAdjuster">
          <lable for="name">Name : </lable>
          <input
            placeholder="John"
            id="firstName"
            className="inputField"
            type="text"
            value={userDetails.firstName}
            onChange={changeHandler}
          />
        </div>
        <div className="widthAdjuster">
          <lable for="surename">SureName : </lable>
          <input
            placeholder="Doe"
            id="lastName"
            className="inputField"
            type="text"
            value={userDetails.lastName}
            onChange={changeHandler}
          />
        </div>
      </div>
      <Button id="button" colorScheme="purple" variant="solid" onClick={updateProfileDetails}>
        Update
      </Button>
    </div>

    </div>
  );
};

export default Profile;
