import React, { useState } from 'react'
import MovieCard from './MovieCard';
import Pagination from './Pagination';
import axios from 'axios';
import { useEffect } from 'react';
import { useContext } from 'react';
import { MovieContext } from './MovieContext';
import { useDispatch, useSelector } from 'react-redux';
import { actionhandleNext, actionhandleprev } from '../slices/paginationSlice';
import fetchMiddleware from '../Middleware/movieMiddleware';
const Movies=()=> {
    const {movies,error,loading}= useSelector((store)=>store.movieState);
    // const[movies,setMovies]=useState([
    //     {
    //         url:'https://fastly.picsum.photos/id/12/1600/400.jpg?hmac=kYZqlmUMFYZ5zunFkdxJXDV27vSNcx6nGzTGipt7DeY',
    //         title:'Movie 1'
    //     },
    //     {
    //         url:'https://fastly.picsum.photos/id/12/1600/400.jpg?hmac=kYZqlmUMFYZ5zunFkdxJXDV27vSNcx6nGzTGipt7DeY',
    //         title:'Movie 2'
    //     },
    //      {
    //         url:'https://fastly.picsum.photos/id/12/1600/400.jpg?hmac=kYZqlmUMFYZ5zunFkdxJXDV27vSNcx6nGzTGipt7DeY',
    //         title:'Movie 3'
    //     },
    //     {
    //         url:'https://fastly.picsum.photos/id/12/1600/400.jpg?hmac=kYZqlmUMFYZ5zunFkdxJXDV27vSNcx6nGzTGipt7DeY',
    //         title:'Movie 4'
    //     },
    //     {
    //         url:'https://fastly.picsum.photos/id/12/1600/400.jpg?hmac=kYZqlmUMFYZ5zunFkdxJXDV27vSNcx6nGzTGipt7DeY',
    //         title:'Movie 4'
    //     },
        
    // ]);
    const {watchList,addToWatchList,removeFromWatchList}=useContext(MovieContext);
    const {pageNo}=useSelector((store)=>store.paginationState);
    const dispatch=useDispatch();
    // const [pageNo,setPageNo]=useState(1);
    // const[watchList,setWatchlist]=useState([]);
    
    
    // const addToWatchList=(movieObj)=>{
    //     let updatedWatchlist=[...watchList,movieObj];
    //     setWatchlist(updatedWatchlist);
    //     localStorage.setItem("watchList",JSON.stringify(updatedWatchlist));
        
    // }

    // const removeFromWatchList=(movieObj)=>{
    //     let filteredMovies=watchList.filter((movie)=>{
    //         return movie.id!=movieObj.id;
    //     })
    //     setWatchlist(filteredMovies);
    //      localStorage.setItem("movies",JSON.stringify(filteredMovies));
    // }


    // handle in middleware
        useEffect(()=>{
        // axios.get(
        // `https://api.themoviedb.org/3/trending/movie/day?api_key=72eba61ae46610b39bdd6036ab4435c2&language=en-US&page=${pageNo}`

        // ).then((res)=>{
        // const movies=[...res.data.results];
        // setMovies(movies)
       
        // // setBannerImg(`https://image.tmdb.org/t/p/original${movie.backdrop_path}`);
        // // setTitle(movie.original_title)
        // })
        dispatch(fetchMiddleware(pageNo))
    },[pageNo]);

    if(loading){
        return (
        <div>
            <div className='text-4xl font-bold text-center m-5'>Loading...</div>
        </div>
        )
    }

    if(error){
         return (
        <div>
            <div className='text-4xl font-bold text-center m-5'>Something went wrong...</div>
        </div>
        )
    }



    //  useEffect(()=>{
    //     let moviesFromLocalstorage=localStorage.getItem("watchList");
    //     if(!moviesFromLocalstorage){
    //       return;
    //     }
    //     setWatchlist(JSON.parse(moviesFromLocalstorage));
    //     console.log(JSON.parse(moviesFromLocalstorage));
    //    },[]);

     
    const handleNext=()=>{
        // setPageNo(pageNo+1);
        dispatch(actionhandleNext(pageNo))
    }

    const handleprev=()=>{
        if(pageNo>1)
        {
        // setPageNo(pageNo-1);
        dispatch(actionhandleprev(pageNo))
        }
    }
  return ( movies &&
    <div className='min-h-screen'>
        <div className='text-4xl font-bold text-center m-5'>Trending Movies</div>
        {/* Movies */}
        <div className='flex justify-evenly gap-12 flex-wrap'>
        { movies.map((movie,index)=>{
            return (
            <MovieCard key={index} movieObj={movie} addToWatchList={addToWatchList} 
            removeFromWatchList={removeFromWatchList}
            watchList={watchList}/>
            )
        })}
        </div>
        {/* Pagination */}
        <Pagination nextPageFn={handleNext} 
        prevPageFn={handleprev} 
        pageNumber={pageNo}></Pagination>
    </div>
  )
}

export default Movies