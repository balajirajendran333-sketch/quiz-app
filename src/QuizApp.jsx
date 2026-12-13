import React, { useState } from "react";
import {
  BookOpen,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  ClipboardList,
  Users,
  GraduationCap,
  ChevronLeft,
  Award,
  Clock,
} from "lucide-react";

// ---------- Design tokens ----------
const C = {
  paper: "#FAF7F0",
  paperDark: "#F1ECE0",
  ink: "#2A241C",
  inkSoft: "#6B6255",
  green: "#2F5233",
  greenDark: "#203A24",
  greenSoft: "#E4ECE3",
  yellow: "#E3A72F",
  yellowSoft: "#FBEDD1",
  coral: "#B5541C",
  coralSoft: "#F5E1D3",
  line: "#DCD3C0",
  white: "#FFFFFF",
};

const serif = { fontFamily: 'Georgia, "Times New Roman", serif' };

// ---------- Seed data ----------
const seedUsers = [
  { id: "t1", name: "Mrs. Alvarez", username: "teacher1", password: "teacher123", role: "teacher" },
  { id: "s1", name: "Priya Sharma", username: "student1", password: "student123", role: "student" },
  { id: "s2", name: "Rahul Nair", username: "student2", password: "student123", role: "student" },
];

const seedQuizzes = [
  {
    id: "q1",
    title: "World Geography Basics",
    createdBy: "t1",
    createdAt: "2026-08-20",
    questions: [
      {
        id: "q1a",
        text: "Which is the largest continent by area?",
        options: ["Africa", "Asia", "Europe", "Antarctica"],
        correctIndex: 1,
      },
      {
        id: "q1b",
        text: "The Nile River is located primarily in which continent?",
        options: ["South America", "Asia", "Africa", "Australia"],
        correctIndex: 2,
      },
      {
        id: "q1c",
        text: "Which country has the largest population?",
        options: ["USA", "India", "China", "Indonesia"],
        correctIndex: 2,
      },
    ],
  },
];

// ---------- Small UI atoms ----------
function PageShell({ children }) {
  return (
    <div style={{ background: C.paper, minHeight: "100vh", color: C.ink }} className="w-full">
      {children}
    </div>
  );
}

function Button({ children, onClick, variant = "primary", type = "button", disabled, className = "" }) {
  const styles = {
    primary: { background: C.green, color: C.white, border: `1px solid ${C.green}` },
    accent: { background: C.yellow, color: C.greenDark, border: `1px solid ${C.yellow}` },
    ghost: { background: "transparent", color: C.green, border: `1px solid ${C.green}` },
    danger: { background: "transparent", color: C.coral, border: `1px solid ${C.coral}` },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded text-sm font-medium transition-opacity hover:opacity-80 disabled:opacity-40 ${className}`}
      style={styles[variant]}
    >
      {children}
    </button>
  );
}

function Tag({ children, color }) {
  return (
    <span
      className="text-xs px-2 py-1 rounded"
      style={{ background: color || C.greenSoft, color: C.greenDark }}
    >
      {children}
    </span>
  );
}

// ---------- Login screen ----------
function LoginScreen({ users, onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const user = users.find((u) => u.username === username && u.password === password);
    if (!user) {
      setError("That username and password don't match any account.");
      return;
    }
    setError("");
    onLogin(user);
  }

  function quickFill(u, p) {
    setUsername(u);
    setPassword(p);
    setError("");
  }

  return (
    <PageShell>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 justify-center mb-6">
            <div
              className="w-10 h-10 rounded flex items-center justify-center"
              style={{ background: C.green }}
            >
              <BookOpen size={20} color={C.white} />
            </div>
            <h1 style={serif} className="text-2xl" >
              Study Hall
            </h1>
          </div>

          <div
            className="rounded p-6"
            style={{ background: C.white, border: `1px solid ${C.line}`, borderLeft: `4px solid ${C.coral}` }}
          >
            <p style={{ color: C.inkSoft }} className="text-sm mb-5">
              Sign in to reach your class dashboard.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="text-xs block mb-1" style={{ color: C.inkSoft }}>Username</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ border: `1px solid ${C.line}`, background: C.paper }}
                  placeholder="e.g. student1"
                />
              </div>
              <div>
                <label className="text-xs block mb-1" style={{ color: C.inkSoft }}>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ border: `1px solid ${C.line}`, background: C.paper }}
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <div className="text-xs px-3 py-2 rounded" style={{ background: C.coralSoft, color: C.coral }}>
                  {error}
                </div>
              )}

              <Button type="submit" variant="primary" className="mt-1">
                Log in
              </Button>
            </form>
          </div>

          <div className="mt-5 text-xs" style={{ color: C.inkSoft }}>
            <p className="mb-2">Demo accounts — tap to fill:</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => quickFill("teacher1", "teacher123")}
                className="px-2 py-1 rounded"
                style={{ background: C.greenSoft, color: C.greenDark }}
              >
                Teacher: teacher1 / teacher123
              </button>
              <button
                onClick={() => quickFill("student1", "student123")}
                className="px-2 py-1 rounded"
                style={{ background: C.yellowSoft, color: C.greenDark }}
              >
                Student: student1 / student123
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

// ---------- Header ----------
function Header({ user, onLogout }) {
  return (
    <div
      className="flex items-center justify-between px-6 py-4"
      style={{ background: C.green, color: C.white }}
    >
      <div className="flex items-center gap-2">
        <BookOpen size={20} />
        <span style={serif} className="text-lg">Study Hall</span>
        <span className="text-xs px-2 py-1 rounded ml-2" style={{ background: "rgba(255,255,255,0.15)" }}>
          {user.role === "teacher" ? "Teacher" : "Student"}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm hidden sm:inline">{user.name}</span>
        <button
          onClick={onLogout}
          className="flex items-center gap-1 text-sm px-3 py-1.5 rounded hover:opacity-80"
          style={{ background: "rgba(255,255,255,0.12)" }}
        >
          <LogOut size={14} />
          Log out
        </button>
      </div>
    </div>
  );
}

// ---------- Teacher: Create Quiz ----------
function emptyQuestion() {
  return {
    id: "q_" + Math.random().toString(36).slice(2, 9),
    text: "",
    options: ["", "", "", ""],
    correctIndex: 0,
  };
}

function CreateQuiz({ onCreate, onCancel }) {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [error, setError] = useState("");

  function updateQuestion(id, patch) {
    setQuestions((qs) => qs.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }

  function updateOption(qid, idx, value) {
    setQuestions((qs) =>
      qs.map((q) => {
        if (q.id !== qid) return q;
        const options = [...q.options];
        options[idx] = value;
        return { ...q, options };
      })
    );
  }

  function addQuestion() {
    setQuestions((qs) => [...qs, emptyQuestion()]);
  }

  function removeQuestion(id) {
    setQuestions((qs) => (qs.length > 1 ? qs.filter((q) => q.id !== id) : qs));
  }

  function handleSubmit() {
    if (!title.trim()) {
      setError("Give the quiz a title.");
      return;
    }
    for (const q of questions) {
      if (!q.text.trim() || q.options.some((o) => !o.trim())) {
        setError("Fill in every question and all four options.");
        return;
      }
    }
    setError("");
    onCreate({ title: title.trim(), questions });
  }

  return (
    <div>
      <button
        onClick={onCancel}
        className="flex items-center gap-1 text-sm mb-4"
        style={{ color: C.inkSoft }}
      >
        <ChevronLeft size={16} /> Back to my quizzes
      </button>

      <h2 style={serif} className="text-xl mb-4">Create a new quiz</h2>

      <div className="rounded p-4 mb-4" style={{ background: C.white, border: `1px solid ${C.line}` }}>
        <label className="text-xs block mb-1" style={{ color: C.inkSoft }}>Quiz title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Chapter 4: Photosynthesis"
          className="w-full px-3 py-2 rounded text-sm outline-none"
          style={{ border: `1px solid ${C.line}`, background: C.paper }}
        />
      </div>

      <div className="flex flex-col gap-4">
        {questions.map((q, qi) => (
          <div key={q.id} className="rounded p-4" style={{ background: C.white, border: `1px solid ${C.line}` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: C.green }}>
                Question {qi + 1}
              </span>
              {questions.length > 1 && (
                <button onClick={() => removeQuestion(q.id)} title="Remove question">
                  <Trash2 size={16} color={C.coral} />
                </button>
              )}
            </div>
            <input
              value={q.text}
              onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
              placeholder="Question text"
              className="w-full px-3 py-2 rounded text-sm outline-none mb-3"
              style={{ border: `1px solid ${C.line}`, background: C.paper }}
            />
            <div className="flex flex-col gap-2">
              {q.options.map((opt, oi) => (
                <div key={oi} className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuestion(q.id, { correctIndex: oi })}
                    title="Mark as correct answer"
                  >
                    {q.correctIndex === oi ? (
                      <CheckCircle2 size={18} color={C.green} />
                    ) : (
                      <Circle size={18} color={C.inkSoft} />
                    )}
                  </button>
                  <input
                    value={opt}
                    onChange={(e) => updateOption(q.id, oi, e.target.value)}
                    placeholder={`Option ${oi + 1}`}
                    className="flex-1 px-3 py-1.5 rounded text-sm outline-none"
                    style={{ border: `1px solid ${C.line}`, background: C.paper }}
                  />
                </div>
              ))}
            </div>
            <p className="text-xs mt-2" style={{ color: C.inkSoft }}>
              Tap the circle next to the correct option.
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={addQuestion}
        className="flex items-center gap-1 text-sm mt-4 px-3 py-2 rounded"
        style={{ border: `1px dashed ${C.line}`, color: C.green }}
      >
        <Plus size={16} /> Add another question
      </button>

      {error && (
        <div className="text-xs px-3 py-2 rounded mt-4" style={{ background: C.coralSoft, color: C.coral }}>
          {error}
        </div>
      )}

      <div className="flex gap-3 mt-5">
        <Button onClick={handleSubmit} variant="primary">Publish quiz</Button>
        <Button onClick={onCancel} variant="ghost">Cancel</Button>
      </div>
    </div>
  );
}

// ---------- Teacher: Quiz list ----------
function TeacherQuizList({ quizzes, submissions, onCreateNew, onViewResults }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 style={serif} className="text-xl">My quizzes</h2>
        <Button onClick={onCreateNew} variant="accent" className="flex items-center gap-1">
          <Plus size={16} /> New quiz
        </Button>
      </div>

      {quizzes.length === 0 ? (
        <div className="rounded p-6 text-sm text-center" style={{ background: C.white, border: `1px dashed ${C.line}`, color: C.inkSoft }}>
          No quizzes yet. Create your first one to get started.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {quizzes.map((q) => {
            const attempts = submissions.filter((s) => s.quizId === q.id);
            return (
              <div
                key={q.id}
                className="rounded p-4 flex items-center justify-between"
                style={{ background: C.white, border: `1px solid ${C.line}` }}
              >
                <div>
                  <p className="font-medium" style={{ color: C.ink }}>{q.title}</p>
                  <p className="text-xs mt-1" style={{ color: C.inkSoft }}>
                    {q.questions.length} question{q.questions.length !== 1 ? "s" : ""} · {attempts.length} attempt{attempts.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <Button onClick={() => onViewResults(q)} variant="ghost">View results</Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------- Teacher: Results for one quiz ----------
function QuizResults({ quiz, submissions, onBack }) {
  const attempts = submissions
    .filter((s) => s.quizId === quiz.id)
    .sort((a, b) => b.score - a.score);

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm mb-4"
        style={{ color: C.inkSoft }}
      >
        <ChevronLeft size={16} /> Back to my quizzes
      </button>

      <h2 style={serif} className="text-xl mb-1">{quiz.title}</h2>
      <p className="text-sm mb-5" style={{ color: C.inkSoft }}>
        {attempts.length} student{attempts.length !== 1 ? "s" : ""} completed this quiz
      </p>

      {attempts.length === 0 ? (
        <div className="rounded p-6 text-sm text-center" style={{ background: C.white, border: `1px dashed ${C.line}`, color: C.inkSoft }}>
          No one has taken this quiz yet.
        </div>
      ) : (
        <div className="rounded overflow-hidden" style={{ border: `1px solid ${C.line}` }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: C.greenSoft }}>
                <th className="text-left px-4 py-2" style={{ color: C.greenDark }}>Student</th>
                <th className="text-left px-4 py-2" style={{ color: C.greenDark }}>Score</th>
                <th className="text-left px-4 py-2" style={{ color: C.greenDark }}>Percent</th>
                <th className="text-left px-4 py-2" style={{ color: C.greenDark }}>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a, i) => {
                const pct = Math.round((a.score / a.total) * 100);
                return (
                  <tr key={a.id} style={{ background: i % 2 === 0 ? C.white : C.paper }}>
                    <td className="px-4 py-2">{a.studentName}</td>
                    <td className="px-4 py-2">{a.score} / {a.total}</td>
                    <td className="px-4 py-2">
                      <span
                        className="px-2 py-0.5 rounded text-xs"
                        style={{
                          background: pct >= 60 ? C.greenSoft : C.coralSoft,
                          color: pct >= 60 ? C.greenDark : C.coral,
                        }}
                      >
                        {pct}%
                      </span>
                    </td>
                    <td className="px-4 py-2" style={{ color: C.inkSoft }}>{a.submittedAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ---------- Teacher dashboard ----------
function TeacherDashboard({ user, quizzes, submissions, onAddQuiz }) {
  const [view, setView] = useState({ mode: "list" }); // list | create | results

  if (view.mode === "create") {
    return (
      <CreateQuiz
        onCancel={() => setView({ mode: "list" })}
        onCreate={(quiz) => {
          onAddQuiz(quiz);
          setView({ mode: "list" });
        }}
      />
    );
  }

  if (view.mode === "results") {
    return (
      <QuizResults
        quiz={view.quiz}
        submissions={submissions}
        onBack={() => setView({ mode: "list" })}
      />
    );
  }

  const myQuizzes = quizzes.filter((q) => q.createdBy === user.id);

  return (
    <TeacherQuizList
      quizzes={myQuizzes}
      submissions={submissions}
      onCreateNew={() => setView({ mode: "create" })}
      onViewResults={(quiz) => setView({ mode: "results", quiz })}
    />
  );
}

// ---------- Student: Take quiz ----------
function TakeQuiz({ quiz, onSubmit, onCancel }) {
  const [answers, setAnswers] = useState({});

  function select(qid, idx) {
    setAnswers((a) => ({ ...a, [qid]: idx }));
  }

  const answeredCount = Object.keys(answers).length;

  function handleSubmit() {
    let score = 0;
    quiz.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) score += 1;
    });
    onSubmit(score, quiz.questions.length, answers);
  }

  return (
    <div>
      <button
        onClick={onCancel}
        className="flex items-center gap-1 text-sm mb-4"
        style={{ color: C.inkSoft }}
      >
        <ChevronLeft size={16} /> Back to quizzes
      </button>

      <h2 style={serif} className="text-xl mb-1">{quiz.title}</h2>
      <p className="text-sm mb-5" style={{ color: C.inkSoft }}>
        {answeredCount} of {quiz.questions.length} answered
      </p>

      <div className="flex flex-col gap-4">
        {quiz.questions.map((q, qi) => (
          <div key={q.id} className="rounded p-4" style={{ background: C.white, border: `1px solid ${C.line}` }}>
            <p className="text-sm font-medium mb-3" style={{ color: C.ink }}>
              {qi + 1}. {q.text}
            </p>
            <div className="flex flex-col gap-2">
              {q.options.map((opt, oi) => {
                const selected = answers[q.id] === oi;
                return (
                  <button
                    key={oi}
                    onClick={() => select(q.id, oi)}
                    className="flex items-center gap-2 text-left px-3 py-2 rounded text-sm"
                    style={{
                      border: `1px solid ${selected ? C.green : C.line}`,
                      background: selected ? C.greenSoft : C.paper,
                    }}
                  >
                    {selected ? <CheckCircle2 size={16} color={C.green} /> : <Circle size={16} color={C.inkSoft} />}
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <Button
          onClick={handleSubmit}
          variant="primary"
          disabled={answeredCount < quiz.questions.length}
        >
          Submit quiz
        </Button>
        {answeredCount < quiz.questions.length && (
          <span className="text-xs ml-3" style={{ color: C.inkSoft }}>
            Answer all questions to submit
          </span>
        )}
      </div>
    </div>
  );
}

// ---------- Student: Result summary ----------
function QuizResultSummary({ quiz, score, total, onBack }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div className="text-center py-10">
      <Award size={40} color={C.yellow} className="mx-auto mb-3" />
      <h2 style={serif} className="text-2xl mb-1">Quiz complete</h2>
      <p className="text-sm mb-6" style={{ color: C.inkSoft }}>{quiz.title}</p>
      <div
        className="inline-block px-6 py-4 rounded mb-6"
        style={{ background: C.white, border: `1px solid ${C.line}` }}
      >
        <p style={serif} className="text-3xl" >{score} / {total}</p>
        <p className="text-sm" style={{ color: pct >= 60 ? C.green : C.coral }}>{pct}% correct</p>
      </div>
      <div>
        <Button onClick={onBack} variant="primary">Back to quizzes</Button>
      </div>
    </div>
  );
}

// ---------- Student dashboard ----------
function StudentDashboard({ user, quizzes, submissions, onSubmitQuiz }) {
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [lastResult, setLastResult] = useState(null);

  const mySubmissions = submissions.filter((s) => s.studentId === user.id);

  if (activeQuiz) {
    return (
      <TakeQuiz
        quiz={activeQuiz}
        onCancel={() => setActiveQuiz(null)}
        onSubmit={(score, total, answers) => {
          onSubmitQuiz(activeQuiz.id, score, total, answers);
          setLastResult({ quiz: activeQuiz, score, total });
          setActiveQuiz(null);
        }}
      />
    );
  }

  if (lastResult) {
    return (
      <QuizResultSummary
        quiz={lastResult.quiz}
        score={lastResult.score}
        total={lastResult.total}
        onBack={() => setLastResult(null)}
      />
    );
  }

  return (
    <div>
      <h2 style={serif} className="text-xl mb-1">Available quizzes</h2>
      <p className="text-sm mb-5" style={{ color: C.inkSoft }}>
        Pick a quiz below and take the test when you're ready.
      </p>

      {quizzes.length === 0 ? (
        <div className="rounded p-6 text-sm text-center" style={{ background: C.white, border: `1px dashed ${C.line}`, color: C.inkSoft }}>
          No quizzes have been assigned yet. Check back soon.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {quizzes.map((q) => {
            const done = mySubmissions.filter((s) => s.quizId === q.id);
            const best = done.length ? Math.max(...done.map((d) => d.score)) : null;
            return (
              <div
                key={q.id}
                className="rounded p-4 flex items-center justify-between"
                style={{ background: C.white, border: `1px solid ${C.line}` }}
              >
                <div>
                  <p className="font-medium" style={{ color: C.ink }}>{q.title}</p>
                  <p className="text-xs mt-1 flex items-center gap-2" style={{ color: C.inkSoft }}>
                    <ClipboardList size={12} /> {q.questions.length} questions
                    {done.length > 0 && (
                      <Tag color={C.yellowSoft}>Best: {best}/{q.questions.length}</Tag>
                    )}
                  </p>
                </div>
                <Button onClick={() => setActiveQuiz(q)} variant={done.length ? "ghost" : "primary"}>
                  {done.length ? "Retake" : "Start quiz"}
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------- Root app ----------
export default function QuizApp() {
  const [users] = useState(seedUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [quizzes, setQuizzes] = useState(seedQuizzes);
  const [submissions, setSubmissions] = useState([]);

  function handleAddQuiz(quiz) {
    setQuizzes((qs) => [
      ...qs,
      {
        id: "q_" + Math.random().toString(36).slice(2, 9),
        createdBy: currentUser.id,
        createdAt: new Date().toISOString().slice(0, 10),
        ...quiz,
      },
    ]);
  }

  function handleSubmitQuiz(quizId, score, total, answers) {
    setSubmissions((subs) => [
      ...subs,
      {
        id: "sub_" + Math.random().toString(36).slice(2, 9),
        quizId,
        studentId: currentUser.id,
        studentName: currentUser.name,
        score,
        total,
        answers,
        submittedAt: new Date().toISOString().slice(0, 10),
      },
    ]);
  }

  if (!currentUser) {
    return <LoginScreen users={users} onLogin={setCurrentUser} />;
  }

  return (
    <PageShell>
      <Header user={currentUser} onLogout={() => setCurrentUser(null)} />
      <div className="max-w-3xl mx-auto px-4 py-8">
        {currentUser.role === "teacher" ? (
          <TeacherDashboard
            user={currentUser}
            quizzes={quizzes}
            submissions={submissions}
            onAddQuiz={handleAddQuiz}
          />
        ) : (
          <StudentDashboard
            user={currentUser}
            quizzes={quizzes}
            submissions={submissions}
            onSubmitQuiz={handleSubmitQuiz}
          />
        )}
      </div>
    </PageShell>
  );
}
