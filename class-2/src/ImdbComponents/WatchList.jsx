import React, { useContext, useEffect, useState } from 'react'
import genreids from '../assets/genre';
import { MovieContext } from './MovieContext';
const WatchList = () => {
  //  const[watchList,setWatchlist]=useState([]);
   const{watchList,setWatchList}=useContext(MovieContext);
   const [search,setSearch]=useState("");
   const[currentGenre,setCurrentGenre]=useState("ALL");
   const[genreList,setGenreList]=useState([]);
  
   const handleAscRatings=()=>{
    let sortedAsc=watchList.sort((a,b)=>{
      return a.vote_average - b.vote_average 
    });
    setWatchList([...sortedAsc]);
   }

   const handleDescRatings=()=>{
    let sortedDesc=watchList.sort((a,b)=>{
      return b.vote_average - a.vote_average 
    });
    setWatchList([...sortedDesc]);
   }

   const handleSearch=(e) =>{
    setSearch(e.target.value);
   }

   useEffect(()=>{
    let moviesFromLocalstorage=localStorage.getItem("watchList");
    if(!moviesFromLocalstorage){
      return;
    }
    setWatchList(JSON.parse(moviesFromLocalstorage));
   },[]);

   useEffect(()=>{
    let genresArr=watchList.map((movie)=>{
      return genreids[movie.genre_ids[0]];
    })
    genresArr=new Set(genresArr);
    setGenreList(["ALL",...genresArr]);
     },[watchList]);

    const handleFilter=(genre)=>{
      setCurrentGenre(genre)
     }

  return (
    // <div>watchList❤💗</div>
    <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md m-5">
      
      {/* searchbar */}
      <div className='flex justify-center my-10'>
        <label className='p-2'>Search: </label>
        <input type='text' placeholder='search movie' value={search} 
        onChange={handleSearch}
        className='border border-gray-500 px-3'/>
      </div>

      {/* Genre */}
      <div className='flex justify-center m-4'>
        {genreList.map((genre)=>{
          return (
            <div key={genre} onClick={()=>handleFilter(genre)}
            className={currentGenre==genre 
               ? "mx-4 flex justify-center items-center bg-blue-400 h-[3rem] w-[9rem] text-white font-bold border rounded-xl cursor-pointer"
              : "mx-4 flex justify-center items-center bg-gray-400 h-[3rem] w-[9rem] text-white border rounded-xl cursor-pointer"
            }>
              {genre}
            </div>
          )
          })
        }
      </div>
      {/* watchlist table */}
      <table className="w-full border-collapse bg-white text-left text-sm text-gray-500">
        <thead>
          <tr className="bg-gray-50">
            <th className="px-6 py-4 font-medium text-gray-900">Name</th>
            <th>
              <div className="flex items-center gap-2">
                <i onClick={handleAscRatings} className='fa-solid fa-arrow-up cursor-pointer'></i>
                <div>Ratings</div>
                <i onClick={handleDescRatings} className='fa-solid fa-arrow-down cursor-pointer'></i>
              </div>
            </th>
            <th>
              
              <div className="flex">
                <div>Popularity</div>
              </div>
            </th>
            <th>
              <div className="flex">
                <div>Genre</div>
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 border-t border-gray-100">
              {watchList
              .filter((movie)=>{
                if(currentGenre=='ALL'){
                  return true;
                }
                return genreids[movie.genre_ids[0]]==currentGenre
              })
              .filter((movie)=>
              movie.title.toLowerCase().includes(search.toLowerCase()))
              .map((movieObj,index)=>(
              <tr key={index} className="hover:bg-gray-50">
                <td className="flex items-center px-6 py-4 font-normal text-gray-900">
                  <img
                    className="h-[6rem] w-[10rem] object-fit"
                    src={`https://image.tmdb.org/t/p/original/${movieObj.backdrop_path}`}
                    alt="movie poster"
                  />
                  <div className="font-medium ml-3 text-gray-700 text-sm">
                    {movieObj.title}
                  </div>
                </td>
                <td className="pl-6 py-4">{movieObj.vote_average}</td>
                <td className="pl-6 py-4">{movieObj.popularity}</td>
                <td className="pl-2 py-4">{genreids[movieObj.genre_ids[0]]}</td>
              </tr>
                ))}
        </tbody>
      </table>
    </div>
  )
}

export default WatchList