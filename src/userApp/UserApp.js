import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Createuser from "./Createuser";
import UserList from "./UserList";
import UpdateUser from "./UpdateUser";

const UserApp = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/create" element={<Createuser />} />
            <Route path="/edit/:id" element={<UpdateUser />} />
        </Routes>
    </BrowserRouter>
  );
};

export default UserApp;


// Create  Read  Update Delete
// POST    GET    PUT   DELETE