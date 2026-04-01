import React, { useEffect, useState } from "react";
import API from "../Api/axios";
import exportPDF from "../utils/exportPdf";

function Attendance() {
  const [data,setData]=useState([]);

  const load = async ()=>{
    const res = await API.get("/Attendance");
    setData(res.data);
  };

  useEffect(()=>{ load(); },[]);

  const mark = async ()=>{
    await API.post("/Attendance");
    load();
  };

  return (
    <div>
      <h2>Attendance</h2>

      <button className="btn btn-success me-2" onClick={mark}>Mark</button>
      <button className="btn btn-secondary" onClick={()=>exportPDF(data)}>Export PDF</button>

      <table className="table mt-3">
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d,i)=>(
            <tr key={i}>
              <td>{d.date}</td>
              <td>{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;