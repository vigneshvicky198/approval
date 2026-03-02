import React, { useEffect, useState } from "react";
import axios from "axios";

const RequestForm = () => {
  const [form, setForm] = useState({
    requester_name: "",
    mobile_number: "",
    request_type: "",
    request_description: "",
    status: "pending"
  });

  const [requests, setRequests] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchAllRequests = async () => {
    const res = await axios.get("http://localhost:5000/api/requests");
    setRequests(res.data);
  };

  useEffect(() => {
    fetchAllRequests();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/api/requests/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/api/requests", form);
    }

    setForm({
      requester_name: "",
      mobile_number: "",
      request_type: "",
      request_description: "",
      status: "pending"
    });

    fetchAllRequests();
  };

  const handleEdit = req => {
    setForm(req);
    setEditId(req.id);
  };

  const handleDelete = async id => {
    await axios.delete(`http://localhost:5000/api/requests/${id}`);
    fetchAllRequests();
  };

  return (
    <div>
      <h2>{editId ? "Update Request" : "Create Request"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="requester_name" value={form.requester_name} onChange={handleChange} placeholder="Name" required />
        <input name="mobile_number" value={form.mobile_number} onChange={handleChange} placeholder="Mobile" required />
        <input name="request_type" value={form.request_type} onChange={handleChange} placeholder="Type" required />
        <input name="request_description" value={form.request_description} onChange={handleChange} placeholder="Description" required />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <button type="submit">{editId ? "Update" : "Submit"}</button>
      </form>

      <h2>All Requests</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.requester_name}</td>
              <td>{r.mobile_number}</td>
              <td>{r.request_type}</td>
              <td>{r.status}</td>
              <td>
                <button onClick={() => handleEdit(r)}>✏ Edit</button>
                <button onClick={() => handleDelete(r.id)}>🗑 Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RequestForm;