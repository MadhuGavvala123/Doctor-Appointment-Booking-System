import React, { useState, useEffect } from "react";
import Layout from "./../../components/Layout";
import axios from "axios";
import { message, Table } from "antd";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  //getUsers
  const getDoctors = async () => {
    try {
      const res = await axios.get("/api/v1/admin/getAllDoctors", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.data.success) {
        setDoctors(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // handle account
  const handleAccountStatus = async (record, status) => {
    try {
      const res = await axios.post(
        "/api/v1/admin/changeAccountStatus",
        { doctorId: record._id, userId: record.userId, status: status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res.data.success) {
        message.success(res.data.message);
        window.location.reload();
      }
    } catch (error) {
      message.error("Something Went Wrong");
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const columns = [
    {
      title: "Doctor Name",
      dataIndex: "name",
      render: (text, record) => (
        <div className="doctor-name-cell">
          <strong>Dr. {record.firstName} {record.lastName}</strong>
        </div>
      ),
    },
    {
      title: "Specialization",
      dataIndex: "specialization",
      render: (text) => (
        <span className="specialization-badge">{text}</span>
      ),
    },
    {
      title: "Phone",
      dataIndex: "phone",
      render: (text) => (
        <span className="phone-number">{text}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (text) => (
        <span className={`status-badge ${text}`}>
          {text.charAt(0).toUpperCase() + text.slice(1)}
        </span>
      ),
    },
    {
      title: "Experience",
      dataIndex: "experience",
      render: (text) => (
        <span className="experience-text">{text}</span>
      ),
    },
    {
      title: "Actions",
      dataIndex: "actions",
      render: (text, record) => (
        <div className="action-buttons">
          {record.status === "pending" ? (
            <button
              className="btn btn-success approve-btn"
              onClick={() => handleAccountStatus(record, "approved")}
            >
              <i className="fa-solid fa-check"></i> Approve
            </button>
          ) : (
            <button className="btn btn-danger reject-btn">
              <i className="fa-solid fa-times"></i> Reject
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <h1 className="text-center m-3">All Doctors</h1>
      <Table columns={columns} dataSource={doctors} />
    </Layout>
  );
};

export default Doctors;
