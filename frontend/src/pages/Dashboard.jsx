import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [counts,setCounts] = useState({ patients:0, doctors:0, appointments:0 });
  const [error,setError] = useState("");
  useEffect(() => {
    Promise.all([api.get("/patients"),api.get("/doctors"),api.get("/appointments")])
      .then(([p,d,a])=>setCounts({patients:p.data.length,doctors:d.data.length,appointments:a.data.length}))
      .catch(()=>setError("Could not load dashboard data."));
  },[]);
  return <section><div className="page-title"><div><h1>Dashboard</h1><p>Hospital overview</p></div></div>
    {error && <p className="error">{error}</p>}
    <div className="stats">
      <div className="stat"><span>Total Patients</span><strong>{counts.patients}</strong></div>
      <div className="stat"><span>Total Doctors</span><strong>{counts.doctors}</strong></div>
      <div className="stat"><span>Total Appointments</span><strong>{counts.appointments}</strong></div>
    </div>
    <div className="panel"><h3>Welcome to CarePoint</h3><p>Use the navigation to manage patient records, doctors and appointments.</p></div>
  </section>;
}
