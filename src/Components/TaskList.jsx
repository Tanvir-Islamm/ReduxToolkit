import { useSelector } from "react-redux";
import { TaskItem } from "./TaskItem";
import '../App.css'

export const TaskList = () => {
  const { items, filters } = useSelector(state => state.tasks);

  const filtered = filters=== 'completed'
    ? items.filter(task => task.completed)
    : items;

  return (
    <ul>
      {filtered.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};
