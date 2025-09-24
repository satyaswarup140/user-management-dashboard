import React from "react";

function UserForm() {
  return (
    <form className="user-form">
      <input type="text" placeholder="First Name" />
      <input type="text" placeholder="Last Name" />
      <input type="email" placeholder="Email" />
      <input type="text" placeholder="Department" />
      <button type="submit">Add User</button>
    </form>
  );
}

export default UserForm;
