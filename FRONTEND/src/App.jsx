import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Auth from './pages/Auth'
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from 'react'
import { getCurrentUser } from './services/api'
import Notes from './pages/Notes'
import Pricing from './pages/Pricing'
import History from './pages/History'
import PaymentSuccess from './pages/PaymentSuccess'
import PaymentFailed from './pages/PaymentFailed'

function App() {

  const dispatch = useDispatch()

  useEffect(()=>{
    getCurrentUser(dispatch)
  },[dispatch])

  const {userData} = useSelector((state) => state.user)

  return (
    <>
     <Routes>
      <Route path='/' element={<Navigate to={'/home'} replace/>}  />
      <Route path='/home' element={userData ? <Home/> : <Navigate to={'/auth '} replace/>}  />
      <Route path='/auth' element={ userData ? <Navigate to={'/home'} replace/> : <Auth/>}/>
      <Route path='/history' element={userData ? <History/> : <Navigate to={'/auth '} replace/>}  />
      <Route path='/notes' element={userData ? <Notes/> : <Navigate to={'/auth '} replace/>}  />
      <Route path='/pricing' element={userData ? <Pricing/> : <Navigate to={'/auth '} replace/>}  />
      <Route path='/payment-success' element={<PaymentSuccess/>} />
      <Route path='/payment-failed' element={<PaymentFailed/>} />
     </Routes>
    </>
  )
}

export default App
