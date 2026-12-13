import React, { useEffect, useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, Eye, Users, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getEmployees, deleteEmployee } from "../services/api";
import { initials, money, dateLabel } from "../utils/helpers";
import Modal from "../components/Modal";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [status, setStatus] = useState("All statuses");
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  async function load() {
    try { const res = await getEmployees(); setEmployees(res.data); }
    catch { alert("Cannot load employees. Please start JSON Server."); }
  }
  useEffect(() => { load(); }, []);

  const departments = [...new Set(employees.map(e => e.department).filter(Boolean))];
  const filtered = useMemo(() => employees.filter(e => {
    const text = [e.name, e.email, e.employeeCode, e.designation].join(" ").toLowerCase();
    return text.includes(query.toLowerCase()) &&
      (department === "All departments" || e.department === department) &&
      (status === "All statuses" || e.status === status);
  }), [employees, query, department, status]);

  async function remove(employee) {
    if (!window.confirm(`Delete ${employee.name}? This cannot be undone.`)) return;
    try { await deleteEmployee(employee.id); setSelected(null); load(); }
    catch { alert("Could not delete employee."); }
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><div className="eyebrow">PEOPLE DIRECTORY</div><h1>Employees</h1><p>Manage your people, roles and employee information.</p></div>
        <button className="primary-button" onClick={() => navigate("/add-employee")}><Plus size={18} /> Add employee</button>
      </div>
      <div className="list-metrics"><div><Users size={18} /><span><b>{employees.length}</b> total employees</span></div><div><span className="metric-dot green-dot" />{employees.filter(e => e.status === "Active").length} active</div></div>
      <section className="panel directory-panel">
        <div className="filter-bar">
          <div className="search-field"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name, email or ID..." /></div>
          <select value={department} onChange={e => setDepartment(e.target.value)}><option>All departments</option>{departments.map(d => <option key={d}>{d}</option>)}</select>
          <select value={status} onChange={e => setStatus(e.target.value)}><option>All statuses</option><option>Active</option><option>Inactive</option><option>On Leave</option></select>
        </div>
        <div className="table-scroll"><table className="data-table"><thead><tr><th>EMPLOYEE</th><th>EMPLOYEE ID</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>SALARY</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
          <tbody>{filtered.map(e => <tr key={e.id}>
            <td><div className="employee-cell"><div className="avatar">{initials(e.name)}</div><div><b>{e.name}</b><span>{e.email}</span></div></div></td>
            <td className="muted-cell">{e.employeeCode || "—"}</td><td>{e.department || "—"}</td><td>{e.designation || "—"}</td><td>{money(e.salary)}</td>
            <td><span className={"status-pill " + (e.status || "Active").toLowerCase().replace(" ", "-")}>{e.status || "Active"}</span></td>
            <td><div className="action-buttons"><button title="View" onClick={() => setSelected(e)}><Eye size={16} /></button><button title="Edit" onClick={() => navigate(`/employees/${e.id}/edit`)}><Pencil size={16} /></button><button className="danger-action" title="Delete" onClick={() => remove(e)}><Trash2 size={16} /></button></div></td>
          </tr>)}</tbody>
        </table>
        {!filtered.length && <div className="empty-state"><Users size={30} /><b>No employees found</b><span>Try changing your search or add a new employee.</span></div>}
        </div>
        <div className="table-footer">Showing <b>{filtered.length}</b> of <b>{employees.length}</b> employees</div>
      </section>
      {selected && <Modal title="Employee details" onClose={() => setSelected(null)}>
        <div className="detail-profile"><div className="avatar avatar-large">{initials(selected.name)}</div><div><h3>{selected.name}</h3><p>{selected.designation}</p></div></div>
        <div className="detail-grid">{[["Employee ID", selected.employeeCode],["Email",selected.email],["Phone",selected.phone],["Department",selected.department],["Salary",money(selected.salary)],["Joining date",dateLabel(selected.joiningDate)],["Age",selected.age],["Address",selected.address],["Status",selected.status]].map(([k,v])=><div key={k}><small>{k}</small><b>{v || "—"}</b></div>)}</div>
      </Modal>}
    </div>
  );
}
