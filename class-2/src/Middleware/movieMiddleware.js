import axios from "axios";
import movieSlice from "../slices/moviSlice";

const actions = movieSlice.actions;

//need pageno in api qparams
const fetchMiddleware = (pageNo) =>{
    return (dispatch)=>{
        dispatch(actions.movieLoading(true));
        axios.get(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=72eba61ae46610b39bdd6036ab4435c2&language=en-US&page=${pageNo}`
        ).then((response)=>{
            dispatch(actions.movieData(response.data.results))
    }).catch((error)=>{
        dispatch(actions.movieError());
    }).finally(()=>{
        dispatch(actions.movieLoading(false));
    })
    }
}

export default fetchMiddleware;