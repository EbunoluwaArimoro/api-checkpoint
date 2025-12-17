import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css'; // We will create this styling file next

const UserList = () => {
  // 1. Use UseState hooks to save data into listOfUSer state
  const [listOfUser, setListOfUser] = useState([]);

  // 2. Use axios to Get data from Link inside useEffect hooks
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUser(response.data); // Save the data to state
      })
      .catch(error => {
        console.error("There was an error fetching the data!", error);
      });
  }, []); // Empty dependency array ensures this runs only once

  return (
    <div className="container">
      <h1 className="title">User Directory</h1>
      <div className="user-grid">
        {/* 3. Map listOfUser to display list of user into screen */}
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <div className="card-header">
              <div className="avatar">{user.name[0]}</div>
              <h2>{user.name}</h2>
            </div>
            
            <div className="card-body">
              <p><strong>Username:</strong> @{user.username}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Website:</strong> {user.website}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;