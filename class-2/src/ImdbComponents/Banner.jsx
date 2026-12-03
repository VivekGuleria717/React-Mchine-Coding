import React from 'react'
import axios from "axios";
import { useState } from 'react';
import { useEffect } from 'react';

function Banner() {
  const[bannerImage,setBannerImg]=useState('https://fastly.picsum.photos/id/10/2500/1667.jpg?hmac=J04WWC_ebchx3WwzbM-Z4_KC_LeLBWr5LZMaAkWkF68');
  const [title, setTitle] = useState("Placeholder Movie");

  useEffect(()=>{
    axios.get(
      'https://api.themoviedb.org/3/trending/movie/day?api_key=72eba61ae46610b39bdd6036ab4435c2&language=en-US&page=1'

    ).then((res)=>{
      const movie=res.data.results[0];
      setBannerImg(`https://image.tmdb.org/t/p/original${movie.backdrop_path}`);
      setTitle(movie.original_title)
    })
  })
  return (
    <div className={`h-72 w-[100vw] bg-cover bg-center flex items-end `}
     style={{backgroundImage:`url(${bannerImage})`}}>
        <div className='text-white text-2xl w-full text-center'>
           {title}
        </div>
    </div>
  )
}

export default Banner