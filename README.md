# Karnavati University Portal — Academic & Hostel Services

Capstone project for **Project 2: Automation of the Academic Section/Hostel Services**,
rebuilt around Karnavati University's real department structure and hostel layout.
MERN stack: React (Vite + Tailwind) + Node/Express + MongoDB.

## Departments
Seeded from Karnavati University's actual constituent institutes:
| Code | Full name |
|---|---|
| UIT | Unitedworld Institute of Technology |
| UID | Unitedworld Institute of Design |
| KSD | Karnavati School of Dentistry |
| UIM | Unitedworld Institute of Management |
| UWSL | Unitedworld School of Law |

## Hostel structure
| Hostel | Block | Gender | Sharing options |
|---|---|---|---|
| Main Campus Hostel | Girls Block | Female only | 2, 3, 6 |
| Extended Campus Hostel | Boys Block | Male only | 3 only |
| United Homes | E Block | Mixed (boys & girls) | 4 |
| United Homes | C Block | Mixed (boys & girls) | 2, 3, 6 |

Students register with a gender, and only see hostel blocks they're eligible for
when requesting a room transfer. Room transfer requests reference real blocks
(not freeform text) — when admin approves one, the student's hostel assignment
is updated automatically.

## Feature set

- JWT auth with 3 roles: `student`, `faculty`, `admin`
- Course management, tied to a department (admin creates, students enroll/drop)
- Grades, attendance (with 75% shortage warning)
- Assignment submission & grading
- Transcript/document requests (transcript, bonafide, migration)
- Hostel services: leave applications, mess subscription, room transfer
  (block + sharing type based), complaint registration

## Setup

### 1. MongoDB
Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
**Database Access** → create a user. **Network Access** → allow `0.0.0.0/0`.
Copy your connection string from **Connect → Drivers**.

> If your network blocks the `mongodb+srv://` DNS lookup (common on some
> college/hostel wifi — you'll see a `querySrv ENOTFOUND` or `ECONNREFUSED`
> error), use the non-SRV connection string instead: on the Connect screen,
> pick an older driver version to get a plain `mongodb://` string with
> multiple hosts listed. That bypasses the SRV DNS lookup entirely.

### 2. Backend
```bash
cd server
npm install
cp .env.example .env
```
Fill in `.env`:
```
PORT=5000
MONGO_URI=<your connection string — replace <username>/<password>, no angle brackets>
JWT_SECRET=<any long random string>
CLIENT_URL=http://localhost:5173
```
Then:
```bash
npm run dev
```
Confirm `http://localhost:5000/api/health` returns `{"status":"ok"}`.

### 3. Seed reference data (departments + hostels) — do this once
With the backend `.env` filled in and MongoDB reachable:
```bash
cd server
node seed.js
```
This populates the 5 departments and 3 hostels/4 blocks listed above. Without
this step, the department and hostel-block dropdowns in the app will be empty.

### 4. Frontend
```bash
cd client
npm install
npm run dev
```
Visit `http://localhost:5173`.

## First run — walkthrough
1. Run the seed script (step 3 above) before doing anything else.
2. Register an **admin** account, then a **faculty** account.
3. Log in as admin → **Courses** tab → create a course, picking a department.
4. Register a **student** account — pick a gender and department at signup.
5. Log in as student → enroll in the course, apply for hostel leave, set a
   mess plan, request a room transfer (you'll only see hostel blocks that
   match your gender), file a complaint.
6. Log in as faculty → post an assignment, mark attendance, upload a grade
   for that course.
7. Log in as admin → approve/reject the leave, transcript, and room transfer
   requests (approving a room transfer updates the student's hostel record);
   resolve the complaint.

## Suggested next build steps
1. **Admin hostel/department management UI** — currently these are seeded
   via script; a CRUD screen for admins to add/edit them would round this out.
2. **Attendance charts** — `Chart.js` or `Recharts` on the student attendance tab.
3. **Notifications** — email/SMS for deadlines, leave decisions, complaint
   resolutions (explicitly called out in the original brief).
4. **File uploads** for assignment submissions (Multer or Cloudinary) instead
   of the current plain-text/link field.

## Folder structure
```
uniport/
  server/
    seed.js               (populates departments + hostel/block structure)
    config/db.js
    models/          (User, Course, Enrollment, Grade, Attendance,
                       Assignment, Submission, LeaveRequest,
                       TranscriptRequest, MessSubscription,
                       RoomTransferRequest, Complaint,
                       Department, Hostel, HostelBlock)
    middleware/       (auth.js — JWT check, roleCheck.js — role gate)
    controllers/       (13 controllers, one per resource)
    routes/            (13 route files, mounted in server.js)
    server.js
  client/
    src/
      api/axios.js
      context/AuthContext.jsx
      components/            (ProtectedRoute, Navbar)
      pages/
        Login.jsx / Register.jsx (gender + department fields for students)
        StudentDashboard.jsx  (Courses, Grades, Attendance, Assignments,
                                Transcripts, Hostel[Leave/Mess/Transfer/Complaints],
                                hostel directory panel)
        FacultyDashboard.jsx  (Grades & attendance, Assignments + grading)
        AdminDashboard.jsx    (Courses w/ department, Hostel leave,
                                Transcripts, Room transfers, Complaints)
```
