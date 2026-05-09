import { useEffect, useState } from "react";

import API from "../api/axios";

const AdminPanel = () => {
  const [tasks, setTasks] = useState(
    []
  );

  const fetchAllTasks = async () => {
    try {
      const { data } =
        await API.get("/tasks/all");

      setTasks(data.tasks);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllTasks();
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>

      {tasks.map((task) => (
        <div key={task._id}>
          <p>{task.title}</p>

          <small>
            {task.createdBy?.email}
          </small>
        </div>
      ))}
    </div>
  );
};

export default AdminPanel;