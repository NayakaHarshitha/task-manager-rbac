function Dashboard() {
  const [tasks, setTasks] = useState([
    {
      _id: 1,
      title: "Finish Backend APIs",
    },
    {
      _id: 2,
      title: "Push GitHub Repository",
    },
  ]);

  const [task, setTask] =
    useState("");

  const addTask = () => {
    if (!task) return;

    setTasks([
      ...tasks,
      {
        _id: Date.now(),
        title: task,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    const filtered =
      tasks.filter(
        (t) => t._id !== id
      );

    setTasks(filtered);
  };

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    window.location.href = "/";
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

          <button onClick={logout}>
            Logout
          </button>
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
          {tasks.map((t) => (
            <div
              className="task-card"
              key={t._id}
            >
              <span>{t.title}</span>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteTask(t._id)
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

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
          padding:12px;
          background:#2563eb;
          border:none;
          border-radius:10px;
          color:white;
          cursor:pointer;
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

        .task-input input{
          flex:1;
          padding:14px;
          border:none;
          border-radius:10px;
          background:#334155;
          color:white;
        }

        .task-input button{
          width:200px;
          background:#2563eb;
          border:none;
          border-radius:10px;
          color:white;
          cursor:pointer;
        }

        .task-list{
          margin-top:30px;
        }

        .task-card{
          background:#1e293b;
          padding:20px;
          border-radius:12px;
          margin-bottom:15px;

          display:flex;
          justify-content:space-between;
          align-items:center;
        }

        .delete-btn{
          width:100px;
          padding:10px;
          border:none;
          border-radius:8px;
          background:red;
          color:white;
          cursor:pointer;
        }
      `}</style>
    </div>
  );
}