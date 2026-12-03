import React, { useState, useMemo } from 'react'
import type { Todo } from '../types/todo';

type SearchTodoProps={
    todos:Todo[],
    setTodos:React.Dispatch<React.SetStateAction<Todo[]>>,
    initialTodos:Todo[]
}
function SearchTodo({todos,setTodos,initialTodos}:SearchTodoProps) {
    const [searchTxt, setSearchTxt]=useState("");
    
    // Memoize the filtered user list based on the search term
  const filteredTodos:Todo[] = useMemo(() => {
    return todos.filter(todo =>
      todo.label.toLowerCase().includes(searchTxt.toLowerCase())
    );
  }, [searchTxt]);

    const handleSearch=()=>{
        const inp=searchTxt.trim();
        if(!inp) return;
        setTodos(filteredTodos);
        // onSearch(inp);
        setSearchTxt("");
    }
  return (
    <div>
        <input type='text' placeholder='type to search' value={searchTxt} onChange={e=>setSearchTxt(e.target.value)}></input>
        <button type='button' onClick={handleSearch}>Search</button>
         <button type='button' onClick={()=>{setSearchTxt(""); setTodos(initialTodos);}}>Reset</button>
    </div>
  )
}

export default SearchTodo