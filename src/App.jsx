import React from 'react'
import Dashboard from './pages/Dashboard'
import CustomerForm from './pages/CustomerForm'
import {Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import AuthForm from './components/AuthForm'
import Home from './pages/Home'

function App() {
  return (
    <>
      <Header />
      <div className='container mt-4'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<AuthForm />} />
          <Route path='/register' element={<AuthForm />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/customer-form/:id?' element={<CustomerForm />} />
        </Routes>
      </div>
    </>



  )
}

export default App
