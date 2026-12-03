import { useState, useEffect } from "react";
import { MovieContext } from "./MovieContext";

export default function MovieContextWrapper({children}){
    const [watchList,setWatchList]=useState([]);

    const addToWatchList=(movieObj)=>{
        let updatedWatchlist=[...watchList,movieObj];
        setWatchList(updatedWatchlist);
        localStorage.setItem("watchList",JSON.stringify(updatedWatchlist));
        
    }

    const removeFromWatchList=(movieObj)=>{
        let filteredMovies=watchList.filter((movie)=>{
            return movie.id!=movieObj.id;
        })
        setWatchList(filteredMovies);
         localStorage.setItem("movies",JSON.stringify(filteredMovies));
    }

    useEffect(()=>{
            let moviesFromLocalstorage=localStorage.getItem("watchList");
            if(!moviesFromLocalstorage){
              return;
            }
            setWatchList(JSON.parse(moviesFromLocalstorage));
           },[]);
           
    return (
        <MovieContext.Provider value={{watchList,addToWatchList,removeFromWatchList,setWatchList}}>
            {children}
        </MovieContext.Provider>
    )
}
