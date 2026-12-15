import React, { useEffect, useState } from "react";
import api from "../services/api";

const empty = { name:"",age:"",gender:"Male",phone:"",email:"",address:"" };
export default function Patients() {
  const [rows,setRows]=useState([]), [form,setForm]=useState(empty), [editing,setEditing]=useState(null), [error,setError]=useState("");
  async function load(){ try { const r=await api.get("/patients"); setRows(r.data); } catch {setError("Could not load patients");} }
  useEffect(()=>{load();},[]);
  function change(e){setForm({...form,[e.target.name]:e.target.value});}
  async function submit(e){
    e.preventDefault();setError("");
    try {
      if(editing) await api.put(`/patients/${editing}`,form); else await api.post("/patients",form);
      setForm(empty);setEditing(null);load();
    } catch(err){setError(err.response?.data?.message || "Save failed");}
  }
  function edit(p){setEditing(p.id);setForm({name:p.name,age:p.age,gender:p.gender,phone:p.phone||"",email:p.email||"",address:p.address||""});}
  async function remove(id){if(!confirm("Delete this patient?"))return;try{await api.delete(`/patients/${id}`);load();}catch(e){setError(e.response?.data?.message||"Delete failed");}}
  return <section><div className="page-title"><div><h1>Patients</h1><p>Register and manage patient records</p></div></div>
    {error&&<p className="error">{error}</p>}
    <form className="panel form-grid" onSubmit={submit}><h3 className="full">{editing?"Edit patient":"Add patient"}</h3>
      <input name="name" placeholder="Full name" value={form.name} onChange={change} required/>
      <input name="age" type="number" min="0" placeholder="Age" value={form.age} onChange={change} required/>
      <select name="gender" value={form.gender} onChange={change}><option>Male</option><option>Female</option><option>Other</option></select>
      <input name="phone" placeholder="Phone" value={form.phone} onChange={change}/>
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change}/>
      <input name="address" placeholder="Address" value={form.address} onChange={change}/>
      <div className="full actions"><button>{editing?"Update patient":"Add patient"}</button>{editing&&<button type="button" className="secondary" onClick={()=>{setEditing(null);setForm(empty);}}>Cancel</button>}</div>
    </form>
    <div className="panel table-wrap"><h3>Patient list</h3><table><thead><tr><th>Name</th><th>Age</th><th>Gender</th><th>Phone</th><th>Actions</th></tr></thead>
      <tbody>{rows.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.age}</td><td>{p.gender}</td><td>{p.phone}</td><td><button className="small secondary" onClick={()=>edit(p)}>Edit</button> <button className="small danger" onClick={()=>remove(p.id)}>Delete</button></td></tr>)}
      {!rows.length&&<tr><td colSpan="5">No patient records yet.</td></tr>}</tbody></table></div>
  </section>;
}
