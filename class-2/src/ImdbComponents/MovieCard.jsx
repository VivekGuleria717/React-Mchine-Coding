import React from 'react';


function MovieCard({movieObj,watchList,addToWatchList, removeFromWatchList}) {
  function doesContain(){
  for(let i=0;i<watchList.length;i++){
    if(watchList[i].id==movieObj.id){
      return true;
    }
  }
  return false;
  }
  return (
    <div className={`h-72 rounded-lg w-48 justify-between flex-col bg-cover bg-center   flex items-end hover:scale-110
     duration-300`}
     style={{backgroundImage:`url(https://image.tmdb.org/t/p/original${movieObj.backdrop_path})`}}>
      {doesContain()==false?
      (
        <div  onClick={()=>addToWatchList(movieObj)} className='m-2 text-xl bg-gray-700 rounded-2xl hover:cursor-pointer'>
          🤍
        </div>
      )
      :
      <div onClick={()=>removeFromWatchList(movieObj)} className='m-2 text-xl bg-gray-700 rounded-2xl hover:cursor-pointer'>
          ❤
        </div>
      }
        
        
        <div className='text-white w-full text-center text-xl p-2 rounded-lg bg-gray-900'>
        {movieObj.title}
        </div>
    </div>
  )
}

export default MovieCard