function TaskItem({ task, onToggle }) {
  return (
    <div className="task-item">
      <div className="task-top">
        <button type="button" onClick={() => onToggle(task.id)}>
          {task.completed ? '✓' : '⭕'}
        </button>
        <div className={'task-text' + (task.completed ? ' done' : '')}>
          {task.text}
        </div>
      </div>
      <div className="task-info">
        <span className="tag">{task.category}</span>
        <span>Дата: {task.createdAt}</span>
      </div>
    </div>
  )
}

export default TaskItem
