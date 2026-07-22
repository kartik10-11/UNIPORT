import { useEffect, useState } from "react";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [transcripts, setTranscripts] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [resolutionNotes, setResolutionNotes] = useState({});
  const [courseForm, setCourseForm] = useState({ code: "", name: "", description: "", department: "", capacity: 60 });
  const [tab, setTab] = useState("courses");

  const loadAll = async () => {
    const [c, dep, l, t, xfer, comp] = await Promise.all([
      api.get("/courses"),
      api.get("/departments"),
      api.get("/leaves"),
      api.get("/transcripts"),
      api.get("/room-transfers"),
      api.get("/complaints"),
    ]);
    setCourses(c.data);
    setDepartments(dep.data);
    setLeaves(l.data);
    setTranscripts(t.data);
    setTransfers(xfer.data);
    setComplaints(comp.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const createCourse = async (e) => {
    e.preventDefault();
    await api.post("/courses", courseForm);
    setCourseForm({ code: "", name: "", description: "", department: "", capacity: 60 });
    loadAll();
  };

  const deleteCourse = async (id) => {
    await api.delete(`/courses/${id}`);
    loadAll();
  };

  const decideLeave = async (id, status) => {
    await api.put(`/leaves/${id}/status`, { status });
    loadAll();
  };

  const decideTranscript = async (id, status) => {
    await api.put(`/transcripts/${id}/status`, { status });
    loadAll();
  };

  const decideTransfer = async (id, status) => {
    await api.put(`/room-transfers/${id}/status`, { status });
    loadAll();
  };

  const resolveComplaint = async (id) => {
    await api.put(`/complaints/${id}/resolve`, { resolutionNote: resolutionNotes[id] || "" });
    loadAll();
  };

  const pendingLeaves = leaves.filter((l) => l.status === "pending");
  const pendingTranscripts = transcripts.filter((t) => t.status === "pending");
  const pendingTransfers = transfers.filter((t) => t.status === "pending");
  const openComplaints = complaints.filter((c) => c.status === "open");

  const statusColor = (status) =>
    status === "approved" || status === "resolved"
      ? "text-accent"
      : status === "rejected"
      ? "text-danger"
      : "text-warn";

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        <div className="flex flex-wrap gap-2 mb-6 border-b border-black/10">
          {[
            { key: "courses", label: "Courses" },
            { key: "hostel", label: `Hostel leave (${pendingLeaves.length})` },
            { key: "transcripts", label: `Transcripts (${pendingTranscripts.length})` },
            { key: "transfers", label: `Room transfers (${pendingTransfers.length})` },
            { key: "complaints", label: `Complaints (${openComplaints.length})` },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
                tab === t.key ? "border-accent text-ink" : "border-transparent text-ink/50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "courses" && (
          <div className="space-y-6">
            <form onSubmit={createCourse} className="bg-white rounded-md border border-black/5 p-4 space-y-2">
              <h2 className="font-semibold text-sm mb-1">Create course</h2>
              <div className="flex gap-3">
                <input
                  required
                  placeholder="Code (e.g. CS301)"
                  value={courseForm.code}
                  onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
                  className="flex-1 rounded-md border border-black/10 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Name"
                  value={courseForm.name}
                  onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
                  className="flex-1 rounded-md border border-black/10 px-3 py-2 text-sm"
                />
              </div>
              <input
                placeholder="Description"
                value={courseForm.description}
                onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
              />
              <select
                required
                value={courseForm.department}
                onChange={(e) => setCourseForm({ ...courseForm, department: e.target.value })}
                className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
              >
                <option value="">-- select department --</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.code} — {d.fullName}
                  </option>
                ))}
              </select>
              <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">
                Add course
              </button>
            </form>

            <div className="grid gap-2">
              {courses.map((c) => (
                <div key={c._id} className="flex justify-between items-center bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                  <span>
                    {c.code} — {c.name}
                    {c.department && (
                      <span className="ml-2 text-xs bg-canvas border border-black/10 rounded px-2 py-0.5 text-ink/60">
                        {c.department.code}
                      </span>
                    )}
                  </span>
                  <button onClick={() => deleteCourse(c._id)} className="text-xs text-danger font-medium">
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "hostel" && (
          <div className="grid gap-2">
            {leaves.length === 0 && <p className="text-sm text-ink/50">No leave requests yet.</p>}
            {leaves.map((l) => (
              <div key={l._id} className="bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium">{l.student.name}</span>
                  <span
                    className={
                      l.status === "approved" ? "text-accent" : l.status === "rejected" ? "text-danger" : "text-warn"
                    }
                  >
                    {l.status}
                  </span>
                </div>
                <p className="text-ink/60">{l.reason}</p>
                <p className="text-ink/40 text-xs mb-2">
                  {new Date(l.fromDate).toLocaleDateString()} – {new Date(l.toDate).toLocaleDateString()}
                </p>
                {l.status === "pending" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => decideLeave(l._id, "approved")}
                      className="text-xs bg-accent text-white rounded-md px-3 py-1"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => decideLeave(l._id, "rejected")}
                      className="text-xs bg-danger text-white rounded-md px-3 py-1"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "transcripts" && (
          <div className="grid gap-2">
            {transcripts.length === 0 && <p className="text-sm text-ink/50">No transcript requests yet.</p>}
            {transcripts.map((t) => (
              <div key={t._id} className="bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium">{t.student.name}</span>
                  <span className={statusColor(t.status)}>{t.status}</span>
                </div>
                <p className="text-ink/60 capitalize mb-2">{t.type}</p>
                {t.status === "pending" && (
                  <div className="flex gap-2">
                    <button onClick={() => decideTranscript(t._id, "approved")} className="text-xs bg-accent text-white rounded-md px-3 py-1">
                      Approve
                    </button>
                    <button onClick={() => decideTranscript(t._id, "rejected")} className="text-xs bg-danger text-white rounded-md px-3 py-1">
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "transfers" && (
          <div className="grid gap-2">
            {transfers.length === 0 && <p className="text-sm text-ink/50">No room transfer requests yet.</p>}
            {transfers.map((t) => (
              <div key={t._id} className="bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium">{t.student.name}</span>
                  <span className={statusColor(t.status)}>{t.status}</span>
                </div>
                <p className="text-ink/60">
                  {t.currentBlock?.blockName || "Unassigned"} → {t.requestedBlock?.blockName} ({t.requestedSharingType} sharing): {t.reason}
                </p>
                {t.status === "pending" && (
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => decideTransfer(t._id, "approved")} className="text-xs bg-accent text-white rounded-md px-3 py-1">
                      Approve
                    </button>
                    <button onClick={() => decideTransfer(t._id, "rejected")} className="text-xs bg-danger text-white rounded-md px-3 py-1">
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "complaints" && (
          <div className="grid gap-2">
            {complaints.length === 0 && <p className="text-sm text-ink/50">No complaints filed yet.</p>}
            {complaints.map((c) => (
              <div key={c._id} className="bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium capitalize">{c.category} — {c.student.name}</span>
                  <span className={statusColor(c.status)}>{c.status}</span>
                </div>
                <p className="text-ink/60 mb-2">{c.description}</p>
                {c.status === "open" ? (
                  <div className="flex gap-2">
                    <input
                      placeholder="Resolution note"
                      onChange={(e) => setResolutionNotes({ ...resolutionNotes, [c._id]: e.target.value })}
                      className="flex-1 rounded-md border border-black/10 px-3 py-2 text-xs"
                    />
                    <button onClick={() => resolveComplaint(c._id)} className="text-xs bg-accent text-white rounded-md px-3 py-1">
                      Mark resolved
                    </button>
                  </div>
                ) : (
                  <p className="text-accent text-xs">Resolution: {c.resolutionNote}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
