import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

const User = () => {
let [user,setUser]=useState(null);
let params=useParams();

useEffect(()=>{
    (async function (){
        const resp=await fetch(`https://fakestoreapi.com/users/${params.id}`);
        const userData=await resp.json();
        console.log(userData);
        setUser(userData);
        
    })()
},[params])
  return (
    <>
    {user==null?<div>loading...</div>:<div>User 1 2 3....{user.email}</div>}
    </>
  )
}

export default User