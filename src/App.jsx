
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Resumesteps from './pages/Resumesteps'
import Userform from './pages/Userform'
import Downloads from './pages/Downloads'
import Allresumes from './pages/Allresumes'
import View from './pages/View'
import Pnf from './pages/Pnf'
import { ToastContainer } from 'react-toastify';
  
function App() {
 

  return (
    <>
      <Header/>
      <Routes>
        <Route path='' element={<Home/>}/>
        <Route path='/steps' element={<Resumesteps/>}/>
        <Route path='/form' element={<Userform/>}/>
        <Route path='/download' element={<Downloads/>}/>
        <Route path='/all-resumes' element={<Allresumes/>}/>
        <Route path='/view/:id' element={<View/>}/>
        {/* requesting invalid url redirect to pnf */}
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
      <Footer/>
       <ToastContainer position="top-right" autoClose={5000} theme="colored" />
    </>
  )
}

export default App
