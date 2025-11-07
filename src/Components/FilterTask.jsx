import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../features/task/taskSlice";
import '../App.css'

export const FilterTask = () => {
  const dispatch = useDispatch();                
  const filter = useSelector(state => state.tasks.filters);

  return (
    <div className="filter"> 
      <button 
        onClick={() => dispatch(setFilter('all'))} 
        className={`button ${filter === 'all' ? 'active' : ''}`}
      >
        All
      </button>

      <button 
        onClick={() => dispatch(setFilter('completed'))} 
        className={`button ${filter === 'completed' ? 'active' : ''}`}
      >
        Completed
      </button>
    </div>
  )
}
