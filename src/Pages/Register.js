import React, { useState } from "react";
import API from "../Api/axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    departmentId: 1,
    roleId: 2
  });

  const register = async () => {
    try {
      await API.post("/Auth/register", data);
      alert("Registered Successfully");
      navigate("/");
    } catch {
      alert("Error in registration");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">Signup</h3>

        <input
          className="form-control mb-2"
          placeholder="Name"
          onChange={(e)=>setData({...data,name:e.target.value})}
        />

        <input
          className="form-control mb-2"
          placeholder="Email"
          onChange={(e)=>setData({...data,email:e.target.value})}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e)=>setData({...data,password:e.target.value})}
        />

        <button className="btn btn-success w-100" onClick={register}>
          Signup
        </button>

        <p className="mt-3 text-center">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;