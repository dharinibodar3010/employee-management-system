import React, { useEffect, useMemo, useState } from "react";
import {
  Users, UserCheck, Building2, ClipboardCheck, ArrowUpRight,
  Clock3, CheckCircle2, AlertCircle, CalendarDays
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis,
  Tooltip, PieChart, Pie, Cell, BarChart, Bar
} from "recharts";
import { getEmployees, getTasks } from "../services/api";
import { initials, dateLabel } from "../utils/helpers";

const COLORS = ["#5b6cf9", "#18a889", "#f5a623", "#e879a5", "#8b72d9", "#60a5fa"];

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    try {
      const [e, t] = await Promise.all([getEmployees(), getTasks()]);
      setEmployees(e.data);
      setTasks(t.data);
      setError("");
    } catch {
      setError("Could not connect to the API. Start JSON Server in the other terminal using npm run server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const active = employees.filter(e => e.status === "Active").length;
  const pending = tasks.filter(t => t.status === "Pending").length;
  const completed = tasks.filter(t => t.status === "Completed").length;

  const departmentData = useMemo(() => {
    const counts = {};
    employees.forEach(e => { counts[e.department || "Other"] = (counts[e.department || "Other"] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [employees]);

  const statusData = [
    { name: "Active", value: active },
    { name: "Inactive", value: employees.filter(e => e.status === "Inactive").length },
    { name: "On Leave", value: employees.filter(e => e.status === "On Leave").length }
  ].filter(x => x.value > 0);

  const taskData = [
    { name: "Pending", value: pending },
    { name: "Working", value: tasks.filter(t => t.status === "Working").length },
    { name: "Completed", value: completed }
  ];

  const recentEmployees = [...employees].slice(-5).reverse();
  const employeeName = id => employees.find(e => String(e.id) === String(id))?.name || "Unassigned";

  const stats = [
    { label: "Total employees", value: employees.length, note: "People in your organization", icon: Users, tone: "blue" },
    { label: "Active employees", value: active, note: "Currently active members", icon: UserCheck, tone: "green" },
    { label: "Departments", value: departmentData.length, note: "Across your organization", icon: Building2, tone: "orange" },
    { label: "Tasks completed", value: completed, note: `${pending} tasks still pending`, icon: ClipboardCheck, tone: "purple" }
  ];

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><div className="eyebrow">OVERVIEW</div><h1>Dashboard</h1><p>Here’s what’s happening with your team today.</p></div>
        <div className="today-chip"><CalendarDays size={16} /> {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</div>
      </div>
      {error && <div className="alert-banner"><AlertCircle size={18} />{error}</div>}
      {loading ? <div className="loading-card">Loading dashboard...</div> : <>
        <div className="stats-grid">
          {stats.map(s => {
            const Icon = s.icon;
            return <article className="stat-card" key={s.label}>
              <div className={"stat-icon " + s.tone}><Icon size={21} /></div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-note">{s.note}</div>
            </article>;
          })}
        </div>

        <div className="charts-grid">
          <section className="panel chart-panel">
            <div className="panel-heading"><div><h3>Department overview</h3><p>Employee distribution by department</p></div><span className="panel-period">ALL TIME</span></div>
            {departmentData.length ? <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={departmentData} margin={{ top: 10, right: 10, left: -22, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" /><XAxis dataKey="name" tick={{ fontSize: 11, fill: "#8490a5" }} axisLine={false} tickLine={false} /><YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#8490a5" }} axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="value" name="Employees" fill="#6675f5" radius={[6, 6, 0, 0]} barSize={34} /></BarChart></ResponsiveContainer></div> : <div className="empty-chart">Add employees to see department statistics.</div>}
          </section>
          <section className="panel chart-panel">
            <div className="panel-heading"><div><h3>Employee status</h3><p>Current workforce status</p></div></div>
            {statusData.length ? <div className="donut-wrap"><ResponsiveContainer width="100%" height={190}><PieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={78} paddingAngle={4}><Cell fill="#18a889" /><Cell fill="#f5a623" /><Cell fill="#8b72d9" /></Pie><Tooltip /></PieChart></ResponsiveContainer><div className="donut-legend">{statusData.map((d, i) => <div key={d.name}><span className={"legend-dot dot-" + i} />{d.name}<b>{d.value}</b></div>)}</div></div> : <div className="empty-chart">No employee records yet.</div>}
          </section>
        </div>

        <div className="bottom-grid">
          <section className="panel task-chart-panel">
            <div className="panel-heading"><div><h3>Task progress</h3><p>Overview of assigned work</p></div><span className="panel-period">{tasks.length} TOTAL</span></div>
            <div className="task-summary">
              {taskData.map((d, i) => <div className="task-summary-item" key={d.name}><div className="task-summary-top"><span>{d.name}</span><b>{d.value}</b></div><div className="progress-track"><div className={"progress-fill progress-" + i} style={{ width: tasks.length ? (d.value / tasks.length * 100) + "%" : "0%" }} /></div></div>)}
            </div>
          </section>
          <section className="panel recent-panel">
            <div className="panel-heading"><div><h3>Recently added employees</h3><p>Your latest team members</p></div></div>
            {recentEmployees.length ? <div className="recent-list">{recentEmployees.map(e => <div className="recent-person" key={e.id}><div className="avatar">{initials(e.name)}</div><div className="recent-person-info"><b>{e.name}</b><span>{e.designation || e.department}</span></div><span className={"status-pill " + (e.status || "Active").toLowerCase().replace(" ", "-")}>{e.status || "Active"}</span></div>)}</div> : <div className="empty-chart">No employees added yet.</div>}
          </section>
        </div>
      </>}
    </div>
  );
}
