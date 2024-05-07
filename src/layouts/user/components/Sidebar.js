import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import CloseBtn from './CloseBtn';
function Sidebar({toggleHandler}) {

  const [selectedIndex, setSelectedIndex] = useState(0);

  const linkItems = [
    { icon: 'home-outline', text: 'Home', path:'/user' },
    {icon: 'cog-outline', text: 'Contest', path:'/user/mycontest'},
    {icon: 'cog-outline', text: 'Tournaments', path:'/user/tournaments'},

  ];
  const handleLinkItemClick = (index) => {
    setSelectedIndex(index);
  };



  return (
    <div className="container">
      <div className='logoContainer'>
      <div >
        Logo
      </div>
      <button onClick={()=>toggleHandler()} className='toggle-btn'>
        <CloseBtn />
      </button>
      </div>
      <hr className='hrline'/>
      <ul className="link-items">
        {linkItems.map((item, index) => (
          <li
            key={index}
            className={`link-item ${selectedIndex === index ? 'active' : ''}`}
            onClick={() => handleLinkItemClick(index)}
          >
            <NavLink to={item.path} className="link">
              <span >
                {item.text}
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
    
    </div>
  );
}

export default Sidebar;