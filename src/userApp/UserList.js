import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const usersData = await axios.get(
      "http://localhost:8000/user/userlist",
    );

    setUsers(usersData.data.data);
  };

  const handleDelete = async (_id) => {
    const deletedData = await axios.delete(`http://localhost:8000/user/delete/${_id}`)

    if(deletedData){
      getData()
    }
    
  }

  return (
    <div>
      <Link to={"/create"} className="btn btn-primary m-4">
        Create User
      </Link>
      <table class="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
            <th scope="col">Mobile</th>
            <th scope="col">Email</th>
            <th scope="col">Password</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item, index) => {
            return (
              <tr>
                <th scope="row">{index + 1}</th>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.mobile}</td>
                <td>{item.email}</td>
                <td>{item.password}</td>
                <td>
                  <Link to={`/edit/${item._id}`} className="btn btn-sm btn-warning">Edit</Link>
                  <button className="btn btn-sm btn-danger" onClick={() => {handleDelete(item._id)}}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
