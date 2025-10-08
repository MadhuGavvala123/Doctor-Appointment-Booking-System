import React, { useEffect, useState } from "react";
import Layout from "./../../components/Layout";
import axios from "axios";
import { Table } from "antd";
const Users = () => {
  const [users, setUsers] = useState([]);

  //getUsers
  const getUsers = async () => {
    try {
      const res = await axios.get("/api/v1/admin/getAllUsers", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // antD table col
  const columns = [
    {
      title: "User Name",
      dataIndex: "name",
      render: (text) => (
        <div className="user-name-cell">
          <strong>{text}</strong>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      render: (text) => (
        <span className="email-address">{text}</span>
      ),
    },
    {
      title: "Role",
      dataIndex: "isDoctor",
      render: (text, record) => (
        <span className={`role-badge ${record.isDoctor ? 'doctor' : 'patient'}`}>
          {record.isDoctor ? "Doctor" : "Patient"}
        </span>
      ),
    },
    {
      title: "Admin",
      dataIndex: "isAdmin",
      render: (text) => (
        <span className={`admin-badge ${text ? 'admin' : 'user'}`}>
          {text ? "Admin" : "User"}
        </span>
      ),
    },
    {
      title: "Actions",
      dataIndex: "actions",
      render: (text, record) => (
        <div className="action-buttons">
          <button className="btn btn-warning block-btn">
            <i className="fa-solid fa-ban"></i> Block
          </button>
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <h1 className="text-center m-2">Users List</h1>
      <Table columns={columns} dataSource={users} />
    </Layout>
  );
};

export default Users;
