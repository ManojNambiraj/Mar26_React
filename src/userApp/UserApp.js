import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Createuser from "./Createuser";
import UserList from "./UserList";

const UserApp = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/create" element={<Createuser />} />
        </Routes>
    </BrowserRouter>
  );
};

export default UserApp;


// Create  Read  Update Delete
// POST    GET    PUT   DELETE