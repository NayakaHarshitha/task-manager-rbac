import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/dashboard");
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Welcome Back 👋</h1>

        <p>
          Login to manage your tasks
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <span>
          New user?
          <Link to="/register">
            Register
          </Link>
        </span>
      </div>
    </div>
  );
}

function Register() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleRegister =
    async () => {
      try {
        await API.post(
          "/auth/register",
          {
            name,
            email,
            password,
          }
        );

        alert("Registered");

        navigate("/");
      } catch (error) {
        alert("Register Failed");
      }
    };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Create Account 🚀</h1>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleRegister}
        >
          Register
        </button>

        <span>
          Already have account?
          <Link to="/">
            Login
          </Link>
        </span>
      </div>
    </div>
  );
}

function Dashboard() {
  const [tasks, setTasks] = useState([
    "Finish Backend APIs",
    "Push GitHub Repository",
  ]);

  const [task, setTask] =
    useState("");

  const addTask = () => {
    if (!task) return;

    setTasks([...tasks, task]);

    setTask("");
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>TaskFlow</h2>

        <p>Dashboard</p>

        <p>Tasks</p>

        <p>Settings</p>
      </div>

      <div className="main">
        <div className="topbar">
          <h1>Dashboard</h1>

          <button>Logout</button>
        </div>

        <div className="stats">
          <div className="card">
            <h3>Total Tasks</h3>

            <h1>{tasks.length}</h1>
          </div>

          <div className="card">
            <h3>Completed</h3>

            <h1>2</h1>
          </div>

          <div className="card">
            <h3>Pending</h3>

            <h1>1</h1>
          </div>
        </div>

        <div className="task-input">
          <input
            placeholder="Add New Task"
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
          />

          <button onClick={addTask}>
            Add
          </button>
        </div>

        <div className="task-list">
          {tasks.map((t, index) => (
            <div
              className="task-card"
              key={index}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:Arial;
        }

        body{
          background:#0f172a;
          color:white;
        }

        .auth-container{
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:linear-gradient(to right,#0f172a,#1e293b);
        }

        .auth-box{
          width:400px;
          background:#1e293b;
          padding:40px;
          border-radius:16px;
        }

        .auth-box h1{
          margin-bottom:10px;
        }

        .auth-box p{
          margin-bottom:20px;
          color:#94a3b8;
        }

        input{
          width:100%;
          padding:14px;
          margin-top:15px;
          border:none;
          border-radius:10px;
          background:#334155;
          color:white;
        }

        button{
          width:100%;
          padding:14px;
          margin-top:20px;
          border:none;
          border-radius:10px;
          background:#2563eb;
          color:white;
          cursor:pointer;
          font-size:16px;
        }

        span{
          display:block;
          margin-top:20px;
        }

        a{
          color:#60a5fa;
          margin-left:5px;
        }

        .dashboard{
          display:flex;
          min-height:100vh;
        }

        .sidebar{
          width:250px;
          background:#111827;
          padding:30px;
        }

        .sidebar h2{
          margin-bottom:40px;
        }

        .sidebar p{
          margin-bottom:20px;
          color:#cbd5e1;
        }

        .main{
          flex:1;
          padding:30px;
        }

        .topbar{
          display:flex;
          justify-content:space-between;
          align-items:center;
        }

        .topbar button{
          width:120px;
        }

        .stats{
          display:flex;
          gap:20px;
          margin-top:30px;
        }

        .card{
          flex:1;
          background:#1e293b;
          padding:25px;
          border-radius:16px;
        }

        .task-input{
          display:flex;
          gap:20px;
          margin-top:30px;
        }

        .task-list{
          margin-top:30px;
        }

        .task-card{
          background:#1e293b;
          padding:20px;
          border-radius:12px;
          margin-bottom:15px;
        }
      `}</style>

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;