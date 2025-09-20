import React from 'react';
import "./index.css";
const PasswordListItems = ({ eachItem , deleteThePasswordItem , showPasswords }) => { 
    const {id,website, username, password} = eachItem
  return (
    <li className="password-card">
      <div className="card-content">
          <div className="avatar">{username[0].toUpperCase()}</div>
        <div className="details">
          <p className="website">{website}</p>
          <p className="username">{username}</p>
          <p className="password">{showPasswords ? password : "*******"}</p>
        </div>
      </div>
      <img onClick={()=>deleteThePasswordItem(id)}
        className='deleteClass'
        alt="deleteIcon"
        src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
      />
    </li>
  );
}
export default PasswordListItems;