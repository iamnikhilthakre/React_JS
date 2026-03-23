import React from 'react'
import Home from './pages/Home'
import Header from './layout/Header'
import Footer from './layout/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import BlogList from './pages/BlogList'
import BlogForm from './pages/BlogForm'
import About from './pages/About'



const App = () => {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<About/>}/>
          <Route path="/createblog" element={<BlogForm/>}/>
          <Route path="/edit/:id" element={<BlogForm/>}/>
          <Route path="/bloglist" element={<BlogList />} />
        </Routes>
        <Footer /></BrowserRouter>
    </>
  )
}

export default App
