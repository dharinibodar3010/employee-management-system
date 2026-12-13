import React, { useEffect, useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { addEmployee, getEmployees, updateEmployee } from "../services/api";

const empty = {
  name: "", email: "", phone: "", age: "", address: "",
  department: "Engineering", designation: "", salary: "",
  joiningDate: new Date().toISOString().slice(0, 10), status: "Active"
};

export default function EmployeeForm() {
  const { id } = useParams();
  const edit = Boolean(id);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (edit) getEmployees().then(res => {
      const found = res.data.find(e => String(e.id) === String(id));
      if (found) setForm({ ...empty, ...found });
      else { alert("Employee not found"); navigate("/employees"); }
    }).catch(() => alert("Could not load employee."));
  }, [id, edit, navigate]);

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const data = {
        ...form,
        age: Number(form.age),
        salary: Number(form.salary)
      };
      if (edit) await updateEmployee(id, data);
      else {
        const all = await getEmployees();
        const max = all.data.reduce((n, emp) => Math.max(n, Number(String(emp.employeeCode || "").replace("EMP", "")) || 0), 0);
        data.employeeCode = "EMP" + String(max + 1).padStart(3, "0");
        await addEmployee(data);
      }
      navigate("/employees");
    } catch { alert("Unable to save. Check that JSON Server is running."); }
    finally { setSaving(false); }
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><div className="eyebrow">PEOPLE DIRECTORY</div><h1>{edit ? "Edit employee" : "Add employee"}</h1><p>{edit ? "Update employee information." : "Add a new member to your organization."}</p></div>
        <button className="secondary-button" onClick={() => navigate("/employees")}><ArrowLeft size={17} /> Back to employees</button>
      </div>
      <form className="panel form-panel" onSubmit={submit}>
        <div className="form-section-title"><div><h3>Personal information</h3><p>Basic details and contact information</p></div></div>
        <div className="form-grid">
          <label>Full name *<input name="name" value={form.name} onChange={change} placeholder="Enter full name" required /></label>
          <label>Email address *<input name="email" type="email" value={form.email} onChange={change} placeholder="name@example.com" required /></label>
          <label>Phone number<input name="phone" value={form.phone} onChange={change} placeholder="10 digit phone number" /></label>
          <label>Age<input name="age" type="number" min="18" max="100" value={form.age} onChange={change} placeholder="Enter age" /></label>
          <label className="full-field">Address<input name="address" value={form.address} onChange={change} placeholder="City, State" /></label>
        </div>
        <div className="form-section-title form-section-spaced"><div><h3>Employment details</h3><p>Role, department and compensation</p></div></div>
        <div className="form-grid">
          <label>Department *<select name="department" value={form.department} onChange={change} required>{["Engineering","Human Resources","Sales","Marketing","Finance","Design","Operations","Support"].map(d => <option key={d}>{d}</option>)}</select></label>
          <label>Designation *<input name="designation" value={form.designation} onChange={change} placeholder="e.g. Software Developer" required /></label>
          <label>Monthly salary (₹)<input name="salary" type="number" min="0" value={form.salary} onChange={change} placeholder="Enter salary" required /></label>
          <label>Joining date<input name="joiningDate" type="date" value={form.joiningDate} onChange={change} /></label>
          <label>Status<select name="status" value={form.status} onChange={change}><option>Active</option><option>Inactive</option><option>On Leave</option></select></label>
        </div>
        <div className="form-actions"><button type="button" className="secondary-button" onClick={() => navigate("/employees")}>Cancel</button><button className="primary-button" disabled={saving}><Save size={17} /> {saving ? "Saving..." : edit ? "Save changes" : "Add employee"}</button></div>
      </form>
    </div>
  );
}
