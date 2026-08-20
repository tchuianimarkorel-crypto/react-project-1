import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Home from './pages/home/home'
import Register from './pages/register/register'
import Product_info from './pages/product_info/product_info'
import Login from './pages/login/login'

export default function App()  {
  return (
    <>
     {/* toaster componnt */}
    
        <Toaster 
        position='top-right'
        toastOptions={{
          success:{
            iconTheme:{
              primary:"#09acf1",
              secondary:"white"
            }
          },
        }}
        />
        {/* end toaster component */}
      <BrowserRouter>
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/product_info/:id' element={<Product_info/>}/>
      </Routes>
    
    </BrowserRouter>
    </>
  
  )
}
