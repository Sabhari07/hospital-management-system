import React, { useEffect, useState } from "react";
import api from "../services/api";
const empty={name:"",specialization:"",phone:"",email:""};
export default function Doctors(){
 const [rows,setRows]=useState([]),[form,setForm]=useState(empty),[editing,setEditing]=useState(null),[error,setError]=useState("");
 async function load(){try{setRows((await api.get("/doctors")).data)}catch{setError("Could not load doctors")}}
 useEffect(()=>{load()},[]);
 function change(e){setForm({...form,[e.target.name]:e.target.value})}
 async function submit(e){e.preventDefault();setError("");try{if(editing)await api.put(`/doctors/${editing}`,form);else await api.post("/doctors",form);setForm(empty);setEditing(null);load()}catch(err){setError(err.response?.data?.message||"Save failed")}}
 async function remove(id){if(!confirm("Delete this doctor?"))return;try{await api.delete(`/doctors/${id}`);load()}catch(err){setError(err.response?.data?.message||"Delete failed")}}
 return <section><div className="page-title"><div><h1>Doctors</h1><p>Manage doctors and specializations</p></div></div>{error&&<p className="error">{error}</p>}
 <form className="panel form-grid" onSubmit={submit}><h3 className="full">{editing?"Edit doctor":"Add doctor"}</h3>
 <input name="name" placeholder="Doctor name" value={form.name} onChange={change} required/>
 <input name="specialization" placeholder="Specialization" value={form.specialization} onChange={change} required/>
 <input name="phone" placeholder="Phone" value={form.phone} onChange={change}/>
 <input name="email" type="email" placeholder="Email" value={form.email} onChange={change}/>
 <div className="full actions"><button>{editing?"Update doctor":"Add doctor"}</button>{editing&&<button type="button" className="secondary" onClick={()=>{setEditing(null);setForm(empty)}}>Cancel</button>}</div></form>
 <div className="panel table-wrap"><h3>Doctor list</h3><table><thead><tr><th>Name</th><th>Specialization</th><th>Phone</th><th>Email</th><th>Actions</th></tr></thead><tbody>
 {rows.map(d=><tr key={d.id}><td>{d.name}</td><td>{d.specialization}</td><td>{d.phone}</td><td>{d.email}</td><td><button className="small secondary" onClick={()=>{setEditing(d.id);setForm({name:d.name,specialization:d.specialization,phone:d.phone||"",email:d.email||""})}}>Edit</button> <button className="small danger" onClick={()=>remove(d.id)}>Delete</button></td></tr>)}
 {!rows.length&&<tr><td colSpan="5">No doctors added yet.</td></tr>}</tbody></table></div></section>;
}
