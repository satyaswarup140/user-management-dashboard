import React, { useEffect, useState } from "react";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import { getUsers } from "../services/api";
import "../styles/dashboard.css";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">User Management Dashboard</h1>
      <SearchBar />
      <UserForm />
      {loading ? <Loader /> : <UserTable users={users} />}
      <Pagination />
    </div>
  );
}

export default Dashboard;
