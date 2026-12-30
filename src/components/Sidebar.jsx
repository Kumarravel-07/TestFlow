import { NavLink, useNavigate } from 'react-router-dom'

function Sidebar() {
  const navigate = useNavigate()

  // Logout returns to the login page.
  function handleLogout() {
    navigate('/')
  }

  return (
    <aside className="sidebar">
      <h2 className="logo">TestFlow</h2>
      <nav>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
        <NavLink to="/testcases" end className={({ isActive }) => isActive ? 'active' : ''}>Test Cases</NavLink>
        <NavLink to="/defects" className={({ isActive }) => isActive ? 'active' : ''}>Defects</NavLink>
        <button type="button" onClick={handleLogout}>Logout</button>
      </nav>
    </aside>
  )
}

export default Sidebar
