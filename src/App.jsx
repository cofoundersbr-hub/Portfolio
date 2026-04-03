import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Banner from './Components/Banner'
import Description from './Components/Description'
import LoginPage from './Components/LoginPage'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Description />
            </>
          }
        />
        <Route path="/user/login" element={<LoginPage />} />
      </Routes>
    </Router>
  )
}

export default App
