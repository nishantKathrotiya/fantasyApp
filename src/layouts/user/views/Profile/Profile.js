// src/Profile.jsx
import React from 'react';
import './Profile.css'; // Importing the CSS file
import { Input, Stack, InputGroup, InputLeftAddon, InputRightAddon, Button } from '@chakra-ui/react';

const Profile = ({ name, email, bio }) => {
  return (
    <div className="form_main">
      <p className="heading">Profile :</p>
      <div className="inputContainer">
      <h4>First Name  : </h4> 
        <input placeholder="Username" id="username" className="inputField" type="text" />
      </div>
      <div className="inputContainer">
        <h4>Last Name  :</h4>  
        <input placeholder="Username" id="username" className="inputField" type="text" />
      </div>
      <div className="inputContainer">
      <h4>Contact Number  : </h4> 
      <Stack spacing={4}>
  <InputGroup>
    
    <Input type='tel' placeholder='phone number' className="inputField1" />
  </InputGroup>

 
</Stack>
        
      </div>
      <div className="inputContainer">
      <h4>DOB  : </h4>
      <Input className="inputField"
        placeholder="Select Date and Time"
        size="md"
        type="datetime-local"
        
      />
      </div>
      <div className="inputContainer">
      <h4>Change Password  : </h4>
        
        <input placeholder="Password" id="password" className="inputField" type="password" />
        <input placeholder=" Rewrite-Password" id="password" className="inputField" type="password" />
      </div>
      
      <Button id="button" colorScheme="purple" variant="solid">
        Save
      </Button>
     
    </div>
  );
};

export default Profile;
