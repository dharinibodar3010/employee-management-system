import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, ClipboardList } from "lucide-react";
import { getEmployees, getTasks, addTask, updateTask, deleteTask } from "../services/api";
import { dateLabel } from "../utils/helpers";
import Modal from "../components/Modal";

const blank = { title: "", description: "", employeeId: "", priority: "Medium", assignDate: new Date().toISOString().slice(0,10), dueDate: "", status: "Pending" };

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);
  const [filter, setFilter] = useState("All");

  async function load() {
    try {
      const [t, e] = await Promise.all([getTasks(), getEmployees()]);
      setTasks(t.data); setEmployees(e.data);
    } catch { alert("Cannot load tasks. Start JSON Server."); }
  }
  useEffect(() => { load(); }, []);
  const nameOf = id => employees.find(e => String(e.id) === String(id))?.name || "Unknown employee";

  function openNew() { setEditing(null); setForm({ ...blank, employeeId: employees[0]?.id || "" }); setShow(true); }
  function openEdit(task) { setEditing(task.id); setForm({ ...blank, ...task }); setShow(true); }
  async function save(e) {
    e.preventDefault();
    try {
      if (editing) await updateTask(editing, form);
      else await addTask(form);
      setShow(false); load();
    } catch { alert("Could not save task."); }
  }
  async function remove(task) {
    if (!window.confirm(`Delete task "${task.title}"?`)) return;
    try { await deleteTask(task.id); load(); } catch { alert("Could not delete task."); }
  }
  const visible = tasks.filter(t => filter === "All" || t.status === filter);

  return (
    <div className="page-content">
      <div className="page-heading"><div><div className="eyebrow">TEAM WORKFLOW</div><h1>Task management</h1><p>Assign work, track progress and keep everyone aligned.</p></div><button className="primary-button" onClick={openNew}><Plus size={18} /> Assign task</button></div>
      <div className="task-filter-tabs">{["All","Pending","Working","Completed"].map(s => <button key={s} className={filter === s ? "tab-active" : ""} onClick={() => setFilter(s)}>{s}<span>{s === "All" ? tasks.length : tasks.filter(t => t.status === s).length}</span></button>)}</div>
      <div className="task-grid">
        {visible.map(task => <article className="panel task-card" key={task.id}>
          <div className="task-card-top"><span className={"priority-pill " + task.priority.toLowerCase()}>{task.priority} priority</span><div className="action-buttons"><button onClick={() => openEdit(task)} title="Edit"><Pencil size={16}/></button><button className="danger-action" onClick={() => remove(task)} title="Delete"><Trash2 size={16}/></button></div></div>
          <h3>{task.title}</h3><p className="task-description">{task.description || "No description provided."}</p>
          <div className="task-assignee"><div className="avatar">{nameOf(task.employeeId).split(" ").map(x => x[0]).slice(0,2).join("")}</div><div><small>ASSIGNED TO</small><b>{nameOf(task.employeeId)}</b></div></div>
          <div className="task-dates"><div><small>ASSIGNED</small><b>{dateLabel(task.assignDate)}</b></div><div><small>DUE DATE</small><b>{dateLabel(task.dueDate)}</b></div></div>
          <div className="task-card-bottom"><span className={"status-pill " + task.status.toLowerCase()}>{task.status}</span><select aria-label="Update task status" value={task.status} onChange={async e => { await updateTask(task.id, { ...task, status: e.target.value }); load(); }}><option>Pending</option><option>Working</option><option>Completed</option></select></div>
        </article>)}
        {!visible.length && <div className="panel empty-state"><ClipboardList size={30}/><b>No tasks here</b><span>Assign a task to get started.</span></div>}
      </div>
      {show && <Modal title={editing ? "Edit task" : "Assign a task"} onClose={() => setShow(false)} wide>
        <form className="modal-form" onSubmit={save}>
          <label>Task title *<input value={form.title} onChange={e => setForm({...form,title:e.target.value})} required placeholder="Enter task title"/></label>
          <label>Description<textarea value={form.description} onChange={e => setForm({...form,description:e.target.value})} rows="3" placeholder="Describe the task"/></label>
          <div className="form-grid">
            <label>Assign to *<select value={form.employeeId} onChange={e => setForm({...form,employeeId:e.target.value})} required><option value="">Select employee</option>{employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}</select></label>
            <label>Priority<select value={form.priority} onChange={e => setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label>
            <label>Assign date<input type="date" value={form.assignDate} onChange={e => setForm({...form,assignDate:e.target.value})}/></label>
            <label>Due date *<input type="date" value={form.dueDate} onChange={e => setForm({...form,dueDate:e.target.value})} required/></label>
            <label>Status<select value={form.status} onChange={e => setForm({...form,status:e.target.value})}><option>Pending</option><option>Working</option><option>Completed</option></select></label>
          </div>
          <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setShow(false)}>Cancel</button><button className="primary-button">{editing ? "Save task" : "Assign task"}</button></div>
        </form>
      </Modal>}
    </div>
  );
}
