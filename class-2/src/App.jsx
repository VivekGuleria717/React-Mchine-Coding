import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import MyComponent from './MyComponents/displayData';
// import Counter from './Tasks/Counter';
// import User from './Tasks/Data/User';
// import UserCard from './Tasks/UserCard';
// import Products from './Tasks/Data/Product';
// import ProductList from './Tasks/Products';
// import ToDoList from './Tasks/ToDo';
import {Route, Routes, Link} from "react-router-dom";
// import Home from './MyComponents/Home';
// import About from './MyComponents/About';
// import Users from './MyComponents/Users';
// import NotFound from './MyComponents/NotFound';
// import User from './MyComponents/User';
import Home from './ImdbComponents/Home';
import WatchList from './ImdbComponents/WatchList';
import Navbar from './ImdbComponents/Navbar';
import Counter from './Tasks/Counter';
import ToDoRedux from './Tasks/ToDoRedux';
import MovieContextWrapper from './ImdbComponents/MovieContextWrapper';
import { Provider } from 'react-redux';
import store from './store';
function App() {
  const [count, setCount] = useState(0)
  // const fruits=['Apple','Banana','Mango'];
  return (
  //   <>
  // <nav>
  //   <ul>
  //     <li><Link to="/">Home Page</Link></li>
  //     <li><Link to="/about">About Page</Link></li>
  //     <li><Link to="/users">Users Page</Link></li>
  //   </ul>
  // </nav>
  //  <Routes>
  //   <Route path="/" element={<Home></Home>}></Route>
  //   <Route path="/about" element={<About></About>}></Route>
  //   <Route path="/users" element={<Users></Users>}></Route>
  //   <Route path="/user/:id" element={<User></User>}></Route>
  //   <Route path="*" element={<NotFound></NotFound>}></Route>
  // </Routes>
  // </>
  // <>
  

  // {<Counter intialcount={count}/>}
  // {<ToDoRedux/> }
  // </>
  <Provider store={store}>
  <MovieContextWrapper>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Home></Home>}></Route>
    <Route path="/watchlist" element={<WatchList></WatchList>}></Route>
  </Routes>
  <div className='text-6xl bg-amber-800 h-60'>
    footer
  </div>
  </MovieContextWrapper>
  </Provider>
  )
}

export default App
