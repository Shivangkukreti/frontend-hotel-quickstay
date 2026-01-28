import { useContext, useState } from 'react'
import Navbar from './components/navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/home'
import Allrooms from './pages/allrooms'
import Room from './pages/room'
import Booking from './pages/booking'
import Login from './components/login'
import { Appcontext } from './appcontext'
import Dashboard from './pages/dashboard'
import Dash from './components/dash'
import Addrooms from './components/addrooms'
import Listrooms from './components/listrooms'
import "./index.css"

function App() {
 
  let isown=useLocation().pathname.includes('owner')
  let {islogin}=useContext(Appcontext)

  return (
    <>
    {islogin && <Login></Login>}
   {!isown && <Navbar></Navbar>}
   <Routes>
    <Route path='/' element={<Home></Home>}></Route>
    <Route path='/allrooms' element={<Allrooms></Allrooms>}/>
    <Route path='/rooms/:id' element={<Room></Room>}/>
    <Route path='/bookings' element={<Booking></Booking>}/>
    <Route path='/owner' element={<Dashboard></Dashboard>}>
    <Route path='dashboard' element={<Dash></Dash>} />
    <Route path='addrooms' element={<Addrooms></Addrooms>} />
    <Route path='listrooms' element={<Listrooms></Listrooms>} />
    </Route>
   </Routes>
    </>
  )
}

export default App
