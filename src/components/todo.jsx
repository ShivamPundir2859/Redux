import { useSelector } from "react-redux"
import AddForm from "./addForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../feature/todo/todoSlice";

export default function Todo() {
   const todos = useSelector((state) => state.todos);
   console.log(todos);
   const dispatch = useDispatch();

   const clickHandle = (id)=>{
      console.log("delete", id);
      dispatch(deleteTodo(id));
   }

   return (
      <>
         <AddForm />
         <h2>Todo List App</h2>
         <ul>
            {todos.map((todo) => (
               <li key={todo.id}>{todo.task}
                  <button onClick={() => clickHandle(todo.id)}>Delete</button>
               </li>
            ))}
         </ul>
      </>
   )
}
