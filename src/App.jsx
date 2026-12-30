import { Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import TestCases from './pages/TestCases'
import TestCaseDetails from './pages/TestCaseDetails'
import Defects from './pages/Defects'

function App() {
  return (
    // Routes connect each URL to one page component.
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/testcases" element={<TestCases />} />
      <Route path="/testcases/:id" element={<TestCaseDetails />} />
      <Route path="/defects" element={<Defects />} />
    </Routes>
  )
}

export default App
