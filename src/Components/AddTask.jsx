import { useState } from "react"
import { addTask } from "../features/task/taskSlice";
import { useDispatch } from "react-redux";
import '../App.css'

export const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch(); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    dispatch(addTask(text));
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        className="input"
        placeholder="Add a task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="button">Add</button>
    </form>
  );
};
