import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UpdateUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [userInput, setUserInput] = useState({
    name: "",
    age: "",
    mobile: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    getUserData()
  }, [])

  const getUserData = async () => {
    try {
      const userData = await axios.get(`http://localhost:8000/user/users/${id}`)

      setUserInput(userData.data.data);
    } catch (error) {
      console.log(error);
      
    }
  }  

  function handleChange({ target: { value, name } }) {
    setUserInput({ ...userInput, [name]: value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postedData = await axios.put(
      `http://localhost:8000/user/edit/${id}`,
      userInput,
    );

    if (postedData) {
      navigate("/");
    }
  };
  return (
    <div className="formParent">
      <form onSubmit={handleSubmit}>
        <h2>Update user</h2>

        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Name
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            value={userInput.name}
            name="name"
            onChange={handleChange}
          />
        </div>

        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Age
          </label>
          <input
            type="number"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
             value={userInput.age}
            name="age"
            onChange={handleChange}
          />
        </div>

        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Mobile
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
             value={userInput.mobile}
            name="mobile"
            onChange={handleChange}
          />
        </div>

        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Email address
          </label>
          <input
            type="email"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
             value={userInput.email}
            name="email"
            onChange={handleChange}
          />
        </div>
        <div class="mb-3">
          <label for="exampleInputPassword1" class="form-label">
            Password
          </label>
          <input
            type="password"
            class="form-control"
            id="exampleInputPassword1"
             value={userInput.password}
            name="password"
            onChange={handleChange}
          />
        </div>

        <button type="submit" class="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default UpdateUser;
