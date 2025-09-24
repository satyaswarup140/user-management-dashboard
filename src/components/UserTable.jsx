import React from "react";

function UserTable({ users }) {
  return (
    <table className="user-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Department</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name.split(" ")[0]}</td>
            <td>{user.name.split(" ")[1]}</td>
            <td>{user.email}</td>
            <td>IT</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;
