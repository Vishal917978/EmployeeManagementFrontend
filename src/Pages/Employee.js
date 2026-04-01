import React, { useEffect, useState } from "react";
import API from "../Api/axios";

function Employees() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ name:"", email:"", password:"", departmentId:1, roleId:2 });
  const [editId, setEditId] = useState(null);

  const load = async () => {
    const res = await API.get("/Employee");
    setData(res.data);
  };

  useEffect(()=>{ load(); },[]);

  const handle = e => setForm({...form,[e.target.name]:e.target.value});

  const save = async () => {
    if(editId){
      await API.put(`/Employee/${editId}`, form);
    } else {
      await API.post("/Employee", form);
    }
    setEditId(null);
    setForm({ name:"", email:"", password:"", departmentId:1, roleId:2 });
    load();
  };

  const edit = (e)=>{
    setEditId(e.id);
    setForm(e);
  };

  const del = async(id)=>{
    await API.delete(`/Employee/${id}`);
    load();
  };

  return (
    <div>
      <h2>Employees</h2>

      <div className="card p-3 mb-3">
        <div className="row">
          <div className="col">
            <input className="form-control" name="name" value={form.name} onChange={handle} placeholder="Name"/>
          </div>
          <div className="col">
            <input className="form-control" name="email" value={form.email} onChange={handle} placeholder="Email"/>
          </div>
          <div className="col">
            <input className="form-control" name="password" value={form.password} onChange={handle} placeholder="Password"/>
          </div>
          <div className="col">
            <button className="btn btn-primary" onClick={save}>
              {editId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </div>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map(e=>(
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.email}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={()=>edit(e)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={()=>del(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;