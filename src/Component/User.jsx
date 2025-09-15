/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { setMainUser, setUsers, setActive } from "../Redux/Slices/States/userSlice";

const User = () => {
  const isActive = useSelector(state => state.user.isActive)
  const dispatch = useDispatch();
  console.log(isActive);

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(user);
    dispatch(setMainUser(user))
    setUser({
      name: "",
      email: "",
      password: "",
    })
    dispatch(setUsers(user))
    dispatch(setActive())

    }
    return (
      <div>
      <h1>User</h1>
      {
        isActive? <h2>True</h2> : <h2>False</h2>
      }
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          name="name"
          value={user.name}
          onChange={handleChange}
          />
        <input
          type="text"
          placeholder="Email"
          name="email"
          value={user.email}
          onChange={handleChange}
          />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={user.password}
          onChange={handleChange}
          />
        <button>Submit</button>
      </form>
    </div>
  );
};


export default User;
