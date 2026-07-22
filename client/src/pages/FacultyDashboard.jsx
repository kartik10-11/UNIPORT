import { useEffect, useState } from "react";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";

const FacultyDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [roster, setRoster] = useState([]);
  const [gradeForm, setGradeForm] = useState({ student: "", marks: "", term: "" });
  const [attForm, setAttForm] = useState({ student: "", date: "", status: "present" });
  const [message, setMessage] = useState("");
  const [panel, setPanel] = useState("grades");

  const [assignments, setAssignments] = useState([]);
  const [assignmentForm, setAssignmentForm] = useState({ title: "", description: "", deadline: "" });
  const [selectedAssignment, setSelectedAssignment] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [gradeInputs, setGradeInputs] = useState({});

  useEffect(() => {
    api.get("/courses").then((res) => setCourses(res.data));
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      api.get(`/enrollments/course/${selectedCourse}`).then((res) => setRoster(res.data));
      api.get(`/assignments/course/${selectedCourse}`).then((res) => setAssignments(res.data));
      setSelectedAssignment("");
      setSubmissions([]);
    } else {
      setRoster([]);
      setAssignments([]);
    }
  }, [selectedCourse]);

  useEffect(() => {
    if (selectedAssignment) {
      api.get(`/submissions/assignment/${selectedAssignment}`).then((res) => setSubmissions(res.data));
    } else {
      setSubmissions([]);
    }
  }, [selectedAssignment]);

  const submitGrade = async (e) => {
    e.preventDefault();
    await api.post("/grades", { ...gradeForm, course: selectedCourse });
    setMessage("Grade recorded.");
    setGradeForm({ student: "", marks: "", term: "" });
  };

  const submitAttendance = async (e) => {
    e.preventDefault();
    await api.post("/attendance", { ...attForm, course: selectedCourse });
    setMessage("Attendance marked.");
    setAttForm({ student: "", date: "", status: "present" });
  };

  const createAssignment = async (e) => {
    e.preventDefault();
    await api.post("/assignments", { ...assignmentForm, course: selectedCourse });
    setAssignmentForm({ title: "", description: "", deadline: "" });
    const res = await api.get(`/assignments/course/${selectedCourse}`);
    setAssignments(res.data);
  };

  const gradeSubmission = async (submissionId) => {
    const input = gradeInputs[submissionId] || {};
    await api.put(`/submissions/${submissionId}/grade`, {
      grade: input.grade,
      feedback: input.feedback || "",
    });
    const res = await api.get(`/submissions/assignment/${selectedAssignment}`);
    setSubmissions(res.data);
  };

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Faculty Dashboard</h1>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Select course</label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="rounded-md border border-black/10 px-3 py-2 text-sm w-full max-w-xs"
          >
            <option value="">-- choose a course --</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
        </div>

        {message && <p className="text-sm text-accent mb-4">{message}</p>}

        {selectedCourse && (
          <div className="flex gap-2 mb-4">
            {["grades", "assignments"].map((p) => (
              <button
                key={p}
                onClick={() => setPanel(p)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize ${
                  panel === p ? "bg-ink text-canvas" : "bg-white border border-black/10 text-ink/60"
                }`}
              >
                {p === "grades" ? "Grades & attendance" : "Assignments"}
              </button>
            ))}
          </div>
        )}

        {selectedCourse && panel === "grades" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-md border border-black/5 p-4">
              <h2 className="font-semibold text-sm mb-3">Upload grade</h2>
              <form onSubmit={submitGrade} className="space-y-2">
                <select
                  required
                  value={gradeForm.student}
                  onChange={(e) => setGradeForm({ ...gradeForm, student: e.target.value })}
                  className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                >
                  <option value="">Select student</option>
                  {roster.map((r) => (
                    <option key={r.student._id} value={r.student._id}>
                      {r.student.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="number"
                  min="0"
                  max="100"
                  placeholder="Marks"
                  value={gradeForm.marks}
                  onChange={(e) => setGradeForm({ ...gradeForm, marks: e.target.value })}
                  className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Term (e.g. Fall 2026)"
                  value={gradeForm.term}
                  onChange={(e) => setGradeForm({ ...gradeForm, term: e.target.value })}
                  className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                />
                <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">
                  Submit grade
                </button>
              </form>
            </div>

            <div className="bg-white rounded-md border border-black/5 p-4">
              <h2 className="font-semibold text-sm mb-3">Mark attendance</h2>
              <form onSubmit={submitAttendance} className="space-y-2">
                <select
                  required
                  value={attForm.student}
                  onChange={(e) => setAttForm({ ...attForm, student: e.target.value })}
                  className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                >
                  <option value="">Select student</option>
                  {roster.map((r) => (
                    <option key={r.student._id} value={r.student._id}>
                      {r.student.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="date"
                  value={attForm.date}
                  onChange={(e) => setAttForm({ ...attForm, date: e.target.value })}
                  className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                />
                <select
                  value={attForm.status}
                  onChange={(e) => setAttForm({ ...attForm, status: e.target.value })}
                  className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
                >
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                </select>
                <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">
                  Mark attendance
                </button>
              </form>
            </div>

            <div className="md:col-span-2 bg-white rounded-md border border-black/5 p-4">
              <h2 className="font-semibold text-sm mb-3">Roster ({roster.length})</h2>
              <div className="grid gap-1 text-sm">
                {roster.map((r) => (
                  <div key={r.student._id} className="flex justify-between px-2 py-1">
                    <span>{r.student.name}</span>
                    <span className="text-ink/50">{r.student.email}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedCourse && panel === "assignments" && (
          <div className="space-y-6">
            <form onSubmit={createAssignment} className="bg-white rounded-md border border-black/5 p-4 space-y-2">
              <h2 className="font-semibold text-sm mb-1">Create assignment</h2>
              <input
                required
                placeholder="Title"
                value={assignmentForm.title}
                onChange={(e) => setAssignmentForm({ ...assignmentForm, title: e.target.value })}
                className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
              />
              <input
                placeholder="Description"
                value={assignmentForm.description}
                onChange={(e) => setAssignmentForm({ ...assignmentForm, description: e.target.value })}
                className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
              />
              <input
                required
                type="date"
                value={assignmentForm.deadline}
                onChange={(e) => setAssignmentForm({ ...assignmentForm, deadline: e.target.value })}
                className="w-full rounded-md border border-black/10 px-3 py-2 text-sm"
              />
              <button className="bg-ink text-canvas text-sm font-medium rounded-md px-4 py-2">
                Post assignment
              </button>
            </form>

            <div>
              <label className="block text-sm font-medium mb-1">View submissions for</label>
              <select
                value={selectedAssignment}
                onChange={(e) => setSelectedAssignment(e.target.value)}
                className="rounded-md border border-black/10 px-3 py-2 text-sm w-full max-w-xs"
              >
                <option value="">-- choose an assignment --</option>
                {assignments.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.title} (due {new Date(a.deadline).toLocaleDateString()})
                  </option>
                ))}
              </select>
            </div>

            {selectedAssignment && (
              <div className="grid gap-3">
                {submissions.length === 0 && <p className="text-sm text-ink/50">No submissions yet.</p>}
                {submissions.map((s) => (
                  <div key={s._id} className="bg-white rounded-md border border-black/5 p-4 text-sm">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{s.student.name}</span>
                      <span className="text-ink/40 text-xs">{new Date(s.submittedAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-ink/60 mb-2">{s.content}</p>
                    {s.grade != null ? (
                      <p className="text-accent text-xs">Graded: {s.grade}/100 — {s.feedback}</p>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          placeholder="Grade"
                          onChange={(e) =>
                            setGradeInputs({
                              ...gradeInputs,
                              [s._id]: { ...gradeInputs[s._id], grade: e.target.value },
                            })
                          }
                          className="w-24 rounded-md border border-black/10 px-3 py-2 text-xs"
                        />
                        <input
                          placeholder="Feedback"
                          onChange={(e) =>
                            setGradeInputs({
                              ...gradeInputs,
                              [s._id]: { ...gradeInputs[s._id], feedback: e.target.value },
                            })
                          }
                          className="flex-1 rounded-md border border-black/10 px-3 py-2 text-xs"
                        />
                        <button
                          onClick={() => gradeSubmission(s._id)}
                          className="bg-ink text-canvas text-xs font-medium rounded-md px-3 py-2"
                        >
                          Save
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;
