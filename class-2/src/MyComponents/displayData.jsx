import React from "react";
 function MyComponent({fruits}){
   return (
    <div>
        <h2>Fruit List:</h2>
        <ul>
            {fruits.map((fruit,index)=>{
                return <li key={index}>{fruit}</li>
            })}
        </ul>
    </div>
   )
 }
 export default MyComponent