import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Sidebar from '../components/Sidebar'

function Dashboard() {
  const [testCases, setTestCases] = useState([])
  const [defects, setDefects] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    // Load both lists so the dashboard counts always match the saved records.
    axios.get('http://localhost:5000/testcases')
      .then((testResponse) => {
        setTestCases(testResponse.data)
        return axios.get('http://localhost:5000/defects')
      })
      .then((defectResponse) => {
        setDefects(defectResponse.data)
        setIsLoading(false)
      })
      .catch(() => {
        setErrorMessage('JSON Server is unavailable. Please start it on port 5000.')
        setIsLoading(false)
      })
  }, [])

  const passedTests = testCases.filter((test) => test.status === 'Passed')
  const failedTests = testCases.filter((test) => test.status === 'Failed')
  const pendingTests = testCases.filter((test) => test.status === 'Pending')
  const openDefects = defects.filter((defect) => defect.status === 'Open')
  const resolvedDefects = defects.filter((defect) => defect.status === 'Resolved')
  const executedTestCount = passedTests.length + failedTests.length

  let passPercentage = 0
  if (executedTestCount > 0) {
    passPercentage = Math.round((passedTests.length / executedTestCount) * 100)
  }

  let executionPercentage = 0
  if (testCases.length > 0) {
    executionPercentage = Math.round((executedTestCount / testCases.length) * 100)
  }

  // JSON Server adds new records to the end of the list.
  const recentTestCases = testCases.slice().reverse().slice(0, 5)

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="content">
        <h1>Dashboard</h1>
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        {isLoading ? (
          <p className="loading-message">Loading dashboard data...</p>
        ) : (
          <>
            <div className="summary-grid">
              <div className="summary-card"><span>Total Test Cases</span><strong>{testCases.length}</strong></div>
              <div className="summary-card"><span>Passed Test Cases</span><strong className="passed">{passedTests.length}</strong></div>
              <div className="summary-card"><span>Failed Test Cases</span><strong className="failed">{failedTests.length}</strong></div>
              <div className="summary-card"><span>Pending Test Cases</span><strong className="pending">{pendingTests.length}</strong></div>
              <div className="summary-card"><span>Total Defects</span><strong>{defects.length}</strong></div>
              <div className="summary-card"><span>Open Defects</span><strong className="open-count">{openDefects.length}</strong></div>
              <div className="summary-card"><span>Resolved Defects</span><strong className="passed">{resolvedDefects.length}</strong></div>
              <div className="summary-card"><span>Test Pass Percentage</span><strong>{passPercentage}%</strong></div>
            </div>

            <section className="progress-card">
              <h2>Test Pass Percentage</h2>
              <div className="progress-track">
                <div className="progress-fill passed-fill" style={{ width: passPercentage + '%' }}></div>
              </div>
              <p>{passedTests.length} passed out of {executedTestCount} executed tests ({passPercentage}%)</p>
              <h2>Test Execution Progress</h2>
              <div className="progress-track">
                <div className="progress-fill execution-fill" style={{ width: executionPercentage + '%' }}></div>
              </div>
              <p>{executedTestCount} executed out of {testCases.length} total tests ({executionPercentage}%)</p>
            </section>

            <section className="table-card">
              <h2>Five Most Recently Added Test Cases</h2>
              {recentTestCases.length === 0 ? (
                <p className="empty-message">No test cases have been added yet.</p>
              ) : (
                <table>
                  <thead>
                    <tr><th>ID</th><th>Title</th><th>Module</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {recentTestCases.map((test) => (
                      <tr key={test.id}>
                        <td>{test.id}</td>
                        <td><Link to={'/testcases/' + test.id}>{test.title}</Link></td>
                        <td>{test.moduleName}</td>
                        <td><span className={'status ' + test.status.toLowerCase()}>{test.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default Dashboard
