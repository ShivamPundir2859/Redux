import { useState } from "react"
import { useDispatch } from "react-redux";
import { addTodo } from "../feature/todo/todoSlice";

export default function AddForm() {
   const [task, settask] = useState("");
   const dispatch = useDispatch();
   
   const submitHandler = (evt) => {
      evt.preventDefault();
      console.log(task);
      dispatch(addTodo(task));
      settask("");
   }
   return(
      <>
      <form onSubmit={submitHandler}>
         <input
            type="text"
            value={task}
            onChange={(e) => settask(e.target.value)}
            placeholder="Add new task"
         />
         <button type="submit">Add Task</button>
      </form>
      </>
   );
}