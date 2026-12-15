import React, { useEffect,useState } from "react";
import api from "../services/api";
const empty={patient_id:"",doctor_id:"",appointment_date:"",appointment_time:"",reason:""};
export default function Appointments(){
 const [rows,setRows]=useState([]),[patients,setPatients]=useState([]),[doctors,setDoctors]=useState([]),[form,setForm]=useState(empty),[error,setError]=useState("");
 async function load(){try{const [a,p,d]=await Promise.all([api.get("/appointments"),api.get("/patients"),api.get("/doctors")]);setRows(a.data);setPatients(p.data);setDoctors(d.data)}catch{setError("Could not load appointment data")}}
 useEffect(()=>{load()},[]);
 function change(e){setForm({...form,[e.target.name]:e.target.value})}
 async function submit(e){e.preventDefault();setError("");try{await api.post("/appointments",form);setForm(empty);load()}catch(err){setError(err.response?.data?.message||"Booking failed")}}
 async function status(id,status){try{await api.patch(`/appointments/${id}/status`,{status});load()}catch(err){setError(err.response?.data?.message||"Update failed")}}
 async function remove(id){if(!confirm("Delete this appointment?"))return;try{await api.delete(`/appointments/${id}`);load()}catch{setError("Delete failed")}}
 return <section><div className="page-title"><div><h1>Appointments</h1><p>Book and manage consultations</p></div></div>{error&&<p className="error">{error}</p>}
 <form className="panel form-grid" onSubmit={submit}><h3 className="full">Book appointment</h3>
 <select name="patient_id" value={form.patient_id} onChange={change} required><option value="">Select patient</option>{patients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
 <select name="doctor_id" value={form.doctor_id} onChange={change} required><option value="">Select doctor</option>{doctors.map(d=><option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>)}</select>
 <input type="date" name="appointment_date" value={form.appointment_date} onChange={change} required/>
 <input type="time" name="appointment_time" value={form.appointment_time} onChange={change} required/>
 <input name="reason" placeholder="Reason for visit" value={form.reason} onChange={change}/>
 <div className="full"><button disabled={!patients.length||!doctors.length}>Book appointment</button></div>
 </form>
 <div className="panel table-wrap"><h3>Appointment list</h3><table><thead><tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead><tbody>
 {rows.map(a=><tr key={a.id}><td>{a.patient_name}</td><td>{a.doctor_name}</td><td>{String(a.appointment_date).slice(0,10)}</td><td>{String(a.appointment_time).slice(0,5)}</td><td>{a.reason}</td><td><select value={a.status} onChange={e=>status(a.id,e.target.value)}><option>Scheduled</option><option>Completed</option><option>Cancelled</option></select></td><td><button className="small danger" onClick={()=>remove(a.id)}>Delete</button></td></tr>)}
 {!rows.length&&<tr><td colSpan="7">No appointments yet.</td></tr>}</tbody></table></div></section>;
}
