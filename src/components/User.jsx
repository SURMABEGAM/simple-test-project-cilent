import React, { use, useState } from "react";

const User = ({ usersPromise }) => {
  const users = use(usersPromise);
  console.log("users data:", users);
  const [usersList, setUsers] = useState([]);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = { name, email };

    fetch("http://localhost:3000/user", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("User added:", data);

        // 🔥 IMPORTANT LINE
        setUsers([...usersList, data.user]);
      });
  };

  return (
    <div>
      <h1> hello bangladesh </h1>
      <div className="text-center mt-3">User Information:</div>
      <form onSubmit={handleAddUser} className="mb-4">
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <br />
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter your name"
          />
          <br />
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <br />
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter your email"
          />
          <br />
          <button type="submit" className="btn btn-primary">
            Add User
          </button>
          <hr />
        </div>
      </form>
      <div className="text-center mt-5 border p-3 bg-light rounded">
        {users.map((user) => (
          <div key={user.id}>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default User;
