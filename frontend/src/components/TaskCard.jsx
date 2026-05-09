const TaskCard = ({
  task,
  onDelete,
}) => {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginTop: "10px",
      }}
    >
      <h4>{task.title}</h4>

      <p>{task.description}</p>

      <button
        onClick={() =>
          onDelete(task._id)
        }
      >
        Delete
      </button>
    </div>
  );
};

export default TaskCard;