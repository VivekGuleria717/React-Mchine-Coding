import { useState } from 'react'
import type { Todo } from './types/todo';
import './App.css'
import ToDoForm from './components/ToDoForm';
import TodoList from './components/TodoList';
import SearchTodo from './components/SearchTodo';
 let nextId=0;
  const INITAL_TODOS:Todo[] = [
    {
      id:nextId++,
      label:'one'
    },
    {
      id:nextId++,
      label:'two'
    },
    {
      id:nextId++,
      label:'three'
    }
  ] 
function App() {
 const [todos, setTodos]= useState<Todo[]>(INITAL_TODOS);

 const addTodo=(label:string)=>{
  setTodos((todos)=>[...todos,{id:nextId++,label}]);
 }
  const deleteTodo=(id:number)=>{
    setTodos((todos)=>todos.filter(todo=>todo.id!=id));
  }

  const editTodo=(id:number, label:string)=>{
    setTodos((todos)=>todos.map((todo)=>todo.id==id?{...todo,label}:todo));
  }

  // const searchTodo=(searchStr:string)=>{
  //   setTodos((todos)=>todos.filter(todo=>todo.label.toLocaleLowerCase().includes(searchStr.toLocaleLowerCase())))
  // }
  return (
    <>
    <h1>Todo list</h1>
      <ToDoForm onAdd={addTodo}/>
      <SearchTodo todos={todos} setTodos={setTodos} initialTodos={INITAL_TODOS}/>
      {/* <button type='button' onClick={()=>setTodos(INITAL_TODOS)}>Reset</button>  */}
      <TodoList todos={todos} onDelete={deleteTodo} onEdit={editTodo}/>
    </>
  )
}

export default App
