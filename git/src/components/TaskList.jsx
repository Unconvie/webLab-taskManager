import TaskItem from './TaskItem'

function TaskList({ tasks, onToggle }) {
  if (tasks.length === 0) {
    return <p className="empty">Задач не найдено</p>
  }

  return (
    <div>
      {tasks.map(function (task) {
        return (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
          />
        )
      })}
    </div>
  )
}

export default TaskList
