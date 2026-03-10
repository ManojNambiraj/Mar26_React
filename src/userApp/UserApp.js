import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Createuser from "./Createuser";

const UserApp = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Createuser />} />
        </Routes>
    </BrowserRouter>
  );
};

export default UserApp;
