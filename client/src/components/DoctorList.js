import React from "react";
import { useNavigate } from "react-router-dom";

const DoctorList = ({ doctor }) => {
  const navigate = useNavigate();
  return (
    <>
      <div
        className="doctor-card m-2"
        style={{ cursor: "pointer" }}
        onClick={() => navigate(`/doctor/book-appointment/${doctor._id}`)}
      >
        <div className="doctor-header">
          <h4 className="doctor-name">
            Dr. {doctor.firstName} {doctor.lastName}
          </h4>
          <div className="doctor-status">
            <span className="status-badge approved">Approved</span>
          </div>
        </div>
        <div className="doctor-body">
          <div className="doctor-info">
            <div className="info-item">
              <i className="fa-solid fa-stethoscope"></i>
              <span className="info-label">Specialization:</span>
              <span className="info-value">{doctor.specialization}</span>
            </div>
            <div className="info-item">
              <i className="fa-solid fa-calendar-check"></i>
              <span className="info-label">Experience:</span>
              <span className="info-value">{doctor.experience}</span>
            </div>
            <div className="info-item">
              <i className="fa-solid fa-dollar-sign"></i>
              <span className="info-label">Consultation Fee:</span>
              <span className="info-value">${doctor.feesPerCunsaltation}</span>
            </div>
            <div className="info-item">
              <i className="fa-solid fa-clock"></i>
              <span className="info-label">Timings:</span>
              <span className="info-value">{doctor.timings[0]} - {doctor.timings[1]}</span>
            </div>
          </div>
          <div className="book-button">
            <button className="btn btn-primary">
              <i className="fa-solid fa-calendar-plus"></i>
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorList;
