import { useEffect, useState } from "react";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const StudentDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [myEnrollments, setMyEnrollments] = useState([]);
  const [grades, setGrades] = useState([]);
  const [attendance, setAttendance] = useState({ records: [], summary: {} });
  const [leaves, setLeaves] = useState([]);
  const [leaveForm, setLeaveForm] = useState({ reason: "", fromDate: "", toDate: "" });
  const [assignments, setAssignments] = useState([]);
  const [mySubmissions, setMySubmissions] = useState([]);
  const [submissionText, setSubmissionText] = useState({});
  const [transcripts, setTranscripts] = useState([]);
  const [transcriptType, setTranscriptType] = useState("transcript");
  const [messSubs, setMessSubs] = useState([]);
  const [messForm, setMessForm] = useState({ month: "", plan: "veg" });
  const [hostels, setHostels] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [transferForm, setTransferForm] = useState({ requestedBlock: "", requestedSharingType: "", reason: "" });
  const [complaints, setComplaints] = useState([]);
  const [complaintForm, setComplaintForm] = useState({ category: "infrastructure", description: "" });

  const [tab, setTab] = useState("courses");
  const [hostelTab, setHostelTab] = useState("leave");

  const loadAll = async () => {
    const [c, e, g, a, l, asg, sub, tr, mess, hostelData, xfer, comp] = await Promise.all([
      api.get("/courses"),
      api.get("/enrollments/my"),
      api.get("/grades/my"),
      api.get("/attendance/my"),
      api.get("/leaves/my"),
      api.get("/assignments/my"),
      api.get("/submissions/my"),
      api.get("/transcripts/my"),
      api.get("/mess/my"),
      api.get("/hostels"),
      api.get("/room-transfers/my"),
      api.get("/complaints/my"),
    ]);
    setCourses(c.data);
    setMyEnrollments(e.data);
    setGrades(g.data);
    setAttendance(a.data);
    setLeaves(l.data);
    setAssignments(asg.data);
    setMySubmissions(sub.data);
    setTranscripts(tr.data);
    setMessSubs(mess.data);
    setHostels(hostelData.data);
    setTransfers(xfer.data);
    setComplaints(comp.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const enroll = async (courseId) => {
    await api.post("/enrollments", { courseId });
    loadAll();
  };
  const drop = async (enrollmentId) => {
    await api.put(`/enrollments/${enrollmentId}/drop`);
    loadAll();
  };
  const submitLeave = async (e) => {
    e.preventDefault();
    await api.post("/leaves", leaveForm);
    setLeaveForm({ reason: "", fromDate: "", toDate: "" });
    loadAll();
  };
  const submitAssignment = async (assignmentId) => {
    const content = submissionText[assignmentId];
    if (!content) return;
    await api.post("/submissions", { assignmentId, content });
    setSubmissionText({ ...submissionText, [assignmentId]: "" });
    loadAll();
  };
  const submitTranscript = async (e) => {
    e.preventDefault();
    await api.post("/transcripts", { type: transcriptType });
    loadAll();
  };
  const submitMess = async (e) => {
    e.preventDefault();
    await api.post("/mess", messForm);
    setMessForm({ month: "", plan: "veg" });
    loadAll();
  };
  const submitTransfer = async (e) => {
    e.preventDefault();
    await api.post("/room-transfers", transferForm);
    setTransferForm({ requestedBlock: "", requestedSharingType: "", reason: "" });
    loadAll();
  };
  const submitComplaint = async (e) => {
    e.preventDefault();
    await api.post("/complaints", complaintForm);
    setComplaintForm({ category: "infrastructure", description: "" });
    loadAll();
  };

  const enrolledCourseIds = myEnrollments.map((en) => en.course._id);
  const submissionFor = (assignmentId) => mySubmissions.find((s) => s.assignment._id === assignmentId);

  const eligibleBlocks = hostels.flatMap((h) =>
    (h.blocks || [])
      .filter((b) => b.allowedGender === "mixed" || b.allowedGender === user?.gender)
      .map((b) => ({ ...b, hostelName: h.name }))
  );
  const selectedBlock = eligibleBlocks.find((b) => b._id === transferForm.requestedBlock);

  const statusColor = (status) =>
    status === "approved" || status === "resolved"
      ? "text-accent"
      : status === "rejected"
      ? "text-danger"
      : "text-warn";

  const tabs = [
    { key: "courses", label: "Courses" },
    { key: "grades", label: "Grades" },
    { key: "attendance", label: "Attendance" },
    { key: "assignments", label: "Assignments" },
    { key: "transcripts", label: "Transcripts" },
    { key: "hostel", label: "Hostel" },
  ];
  const hostelTabs = [
    { key: "leave", label: "Leave" },
    { key: "mess", label: "Mess" },
    { key: "transfer", label: "Room transfer" },
    { key: "complaints", label: "Complaints" },
  ];

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Student Dashboard</h1>

        <div className="flex flex-wrap gap-2 mb-6 border-b border-black/10">
          {tabs.map((t) => (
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
            <section>
              <h2 className="font-semibold mb-2">My enrolled courses</h2>
              {myEnrollments.length === 0 && <p className="text-sm text-ink/50">No enrollments yet.</p>}
              <div className="grid gap-2">
                {myEnrollments.map((en) => (
                  <div key={en._id} className="flex justify-between items-center bg-white rounded-md border border-black/5 px-4 py-3">
                    <span className="text-sm">{en.course.code} — {en.course.name}</span>
                    <button onClick={() => drop(en._id)} className="text-xs text-danger font-medium">Drop</button>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h2 className="font-semibold mb-2">Available courses</h2>
              <div className="grid gap-2">
                {courses.filter((c) => !enrolledCourseIds.includes(c._id)).map((c) => (
                  <div key={c._id} className="flex justify-between items-center bg-white rounded-md border border-black/5 px-4 py-3">
                    <span className="text-sm">{c.code} — {c.name}</span>
                    <button onClick={() => enroll(c._id)} className="text-xs text-accent font-medium">Add</button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {tab === "grades" && (
          <div className="grid gap-2">
            {grades.length === 0 && <p className="text-sm text-ink/50">No grades posted yet.</p>}
            {grades.map((g) => (
              <div key={g._id} className="flex justify-between bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                <span>{g.course.code} — {g.term}</span>
                <span className="font-semibold">{g.marks}/100</span>
              </div>
            ))}
          </div>
        )}

        {tab === "attendance" && (
          <div>
            <div className="bg-white rounded-md border border-black/5 px-4 py-3 mb-4 text-sm">
              Overall attendance: <span className="font-semibold">{attendance.summary?.percentage}%</span>
              {" "}({attendance.summary?.present}/{attendance.summary?.total})
              {attendance.summary?.percentage < 75 && (
                <span className="ml-2 text-warn font-medium">⚠ Below 75% threshold</span>
              )}
            </div>
            <div className="grid gap-2">
              {attendance.records?.map((r) => (
                <div key={r._id} className="flex justify-between bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                  <span>{r.course.code} — {new Date(r.date).toLocaleDateString()}</span>
                  <span className={r.status === "present" ? "text-accent" : "text-danger"}>{r.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "assignments" && (
          <div className="grid gap-3">
            {assignments.length === 0 && <p className="text-sm text-ink/50">No assignments posted yet.</p>}
            {assignments.map((a) => {
              const sub = submissionFor(a._id);
              return (
                <div key={a._id} className="bg-white rounded-md border border-black/5 p-4 text-sm">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium">{a.course.code} — {a.title}</span>
                    <span className="text-ink/40 text-xs">Due {new Date(a.deadline).toLocaleDateString()}</span>
                  </div>
                  <p className="text-ink/60 mb-2">{a.description}</p>
                  {sub ? (
                    <div className="bg-canvas rounded-md px-3 py-2 text-xs">
                      Submitted. {sub.grade != null ? (
                        <span className="text-accent font-medium">Grade: {sub.grade}/100 — {sub.feedback || "no feedback"}</span>
                      ) : (
                        <span className="text-warn">Awaiting grading</span>
                      )}
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        placeholder="Paste submission text or link"
                        value={submissionText[a._id] || ""}
                        onChange={(e) => setSubmissionText({ ...submissionText, [a._id]: e.target.value })}
                        className="flex-1 rounded-md border border-black/10 px-3 py-2 text-xs"
                      />
                      <button
                        onClick={() => submitAssignment(a._id)}
                        className="bg-ink text-canvas text-xs font-medium rounded-md px-3 py-2"
                      >
                        Submit
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === "transcripts" && (
          <div className="space-y-6">
            <form onSubmit={submitTranscript} className="bg-white rounded-md border border-black/5 p-4 flex gap-3 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Document type</label>
                <select
                  value={transcriptType}
                  onChange={(e) => setTranscriptType(e.target.value)}
                  className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                >
                  <option value="transcript">Official transcript</option>
                  <option value="bonafide">Bonafide certificate</option>
                  <option value="migration">Migration certificate</option>
                </select>
              </div>
              <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">Request</button>
            </form>
            <div className="grid gap-2">
              {transcripts.map((t) => (
                <div key={t._id} className="flex justify-between bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                  <span className="capitalize">{t.type}</span>
                  <span className={statusColor(t.status)}>{t.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "hostel" && (
          <div>
            <div className="bg-white rounded-md border border-black/5 p-4 mb-4">
              <h2 className="font-semibold text-sm mb-2">Hostel directory</h2>
              <div className="grid gap-1.5 text-xs text-ink/60">
                {hostels.map((h) => (
                  <div key={h._id}>
                    <span className="font-medium text-ink">{h.name}</span>
                    {" — "}
                    {(h.blocks || [])
                      .map((b) => `${b.blockName} (${b.allowedGender}, ${b.sharingOptions.join("/")} sharing)`)
                      .join(", ")}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 mb-4">
              {hostelTabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setHostelTab(t.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    hostelTab === t.key ? "bg-ink text-canvas" : "bg-white border border-black/10 text-ink/60"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {hostelTab === "leave" && (
              <div className="space-y-4">
                <form onSubmit={submitLeave} className="bg-white rounded-md border border-black/5 p-4 space-y-3">
                  <h2 className="font-semibold text-sm">Apply for hostel leave</h2>
                  <input
                    required placeholder="Reason" value={leaveForm.reason}
                    onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                    className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                  />
                  <div className="flex gap-3">
                    <input type="date" required value={leaveForm.fromDate}
                      onChange={(e) => setLeaveForm({ ...leaveForm, fromDate: e.target.value })}
                      className="flex-1 rounded-md border border-black/10 px-3 py-2 text-sm" />
                    <input type="date" required value={leaveForm.toDate}
                      onChange={(e) => setLeaveForm({ ...leaveForm, toDate: e.target.value })}
                      className="flex-1 rounded-md border border-black/10 px-3 py-2 text-sm" />
                  </div>
                  <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">Submit request</button>
                </form>
                <div className="grid gap-2">
                  {leaves.map((l) => (
                    <div key={l._id} className="flex justify-between bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                      <span>{l.reason} ({new Date(l.fromDate).toLocaleDateString()} – {new Date(l.toDate).toLocaleDateString()})</span>
                      <span className={statusColor(l.status)}>{l.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {hostelTab === "mess" && (
              <div className="space-y-4">
                <form onSubmit={submitMess} className="bg-white rounded-md border border-black/5 p-4 flex gap-3 items-end">
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">Month</label>
                    <input type="month" required value={messForm.month}
                      onChange={(e) => setMessForm({ ...messForm, month: e.target.value })}
                      className="w-full rounded-md border border-black/10 px-3 py-2 text-sm" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">Plan</label>
                    <select value={messForm.plan} onChange={(e) => setMessForm({ ...messForm, plan: e.target.value })}
                      className="w-full rounded-md border border-black/10 px-3 py-2 text-sm">
                      <option value="veg">Veg</option>
                      <option value="non-veg">Non-veg</option>
                      <option value="jain">Jain</option>
                      <option value="none">No subscription</option>
                    </select>
                  </div>
                  <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">Save</button>
                </form>
                <div className="grid gap-2">
                  {messSubs.map((m) => (
                    <div key={m._id} className="flex justify-between bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                      <span>{m.month}</span>
                      <span className="capitalize">{m.plan}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {hostelTab === "transfer" && (
              <div className="space-y-4">
                <form onSubmit={submitTransfer} className="bg-white rounded-md border border-black/5 p-4 space-y-3">
                  <h2 className="font-semibold text-sm">Request room transfer</h2>
                  <p className="text-xs text-ink/50">
                    Current: {user?.hostelBlock ? "assigned block on file" : "no block assigned yet"}
                    {user?.roomNumber ? ` — Room ${user.roomNumber}` : ""}
                  </p>
                  <select
                    required
                    value={transferForm.requestedBlock}
                    onChange={(e) =>
                      setTransferForm({ ...transferForm, requestedBlock: e.target.value, requestedSharingType: "" })
                    }
                    className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                  >
                    <option value="">-- select hostel block --</option>
                    {eligibleBlocks.map((b) => (
                      <option key={b._id} value={b._id}>
                        {b.hostelName} — {b.blockName}
                      </option>
                    ))}
                  </select>
                  {selectedBlock && (
                    <select
                      required
                      value={transferForm.requestedSharingType}
                      onChange={(e) => setTransferForm({ ...transferForm, requestedSharingType: e.target.value })}
                      className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                    >
                      <option value="">-- select sharing type --</option>
                      {selectedBlock.sharingOptions.map((s) => (
                        <option key={s} value={s}>
                          {s} sharing
                        </option>
                      ))}
                    </select>
                  )}
                  <input required placeholder="Reason" value={transferForm.reason}
                    onChange={(e) => setTransferForm({ ...transferForm, reason: e.target.value })}
                    className="w-full rounded-md border border-black/10 px-3 py-2 text-sm" />
                  <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">Submit request</button>
                </form>
                <div className="grid gap-2">
                  {transfers.map((t) => (
                    <div key={t._id} className="flex justify-between bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                      <span>
                        {t.currentBlock?.blockName || "Unassigned"} → {t.requestedBlock?.blockName} ({t.requestedSharingType} sharing)
                      </span>
                      <span className={statusColor(t.status)}>{t.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {hostelTab === "complaints" && (
              <div className="space-y-4">
                <form onSubmit={submitComplaint} className="bg-white rounded-md border border-black/5 p-4 space-y-3">
                  <h2 className="font-semibold text-sm">Register a complaint</h2>
                  <select value={complaintForm.category}
                    onChange={(e) => setComplaintForm({ ...complaintForm, category: e.target.value })}
                    className="w-full rounded-md border border-black/10 px-3 py-2 text-sm">
                    <option value="infrastructure">Infrastructure</option>
                    <option value="gym">Gym</option>
                    <option value="sports">Sports</option>
                    <option value="mess">Mess</option>
                    <option value="other">Other</option>
                  </select>
                  <input required placeholder="Describe the issue" value={complaintForm.description}
                    onChange={(e) => setComplaintForm({ ...complaintForm, description: e.target.value })}
                    className="w-full rounded-md border border-black/10 px-3 py-2 text-sm" />
                  <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">Submit</button>
                </form>
                <div className="grid gap-2">
                  {complaints.map((c) => (
                    <div key={c._id} className="bg-white rounded-md border border-black/5 px-4 py-3 text-sm">
                      <div className="flex justify-between">
                        <span className="capitalize font-medium">{c.category}</span>
                        <span className={statusColor(c.status)}>{c.status}</span>
                      </div>
                      <p className="text-ink/60">{c.description}</p>
                      {c.resolutionNote && <p className="text-accent text-xs mt-1">Resolution: {c.resolutionNote}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
