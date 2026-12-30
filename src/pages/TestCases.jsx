import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Sidebar from '../components/Sidebar'
import TestCaseForm from '../components/TestCaseForm'
import DeleteConfirmPopup from '../components/DeleteConfirmPopup'
import SuccessPopup from '../components/SuccessPopup'

const emptyForm = {
  title: '',
  moduleName: '',
  description: '',
  testSteps: '',
  expectedResult: '',
  actualResult: '',
  priority: 'Medium',
  status: 'Pending'
}

function TestCases() {
  const [testCases, setTestCases] = useState([])
  const [searchText, setSearchText] = useState('')
  const [moduleFilter, setModuleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteErrorMessage, setDeleteErrorMessage] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    loadTestCases()
  }, [])

  function loadTestCases() {
    setIsLoading(true)
    axios.get('http://localhost:5000/testcases')
      .then((response) => {
        setTestCases(response.data)
        setErrorMessage('')
        setIsLoading(false)
      })
      .catch(() => {
        setErrorMessage('JSON Server is unavailable. Please start it on port 5000.')
        setIsLoading(false)
      })
  }

  function openAddForm() {
    setFormData(emptyForm)
    setEditing(false)
    setSelectedId(null)
    setErrors({})
    setErrorMessage('')
    setShowForm(true)
  }

  function openEditForm(test) {
    setFormData({ ...test })
    setEditing(true)
    setSelectedId(test.id)
    setErrors({})
    setErrorMessage('')
    setShowForm(true)
  }

  function duplicateTestCase(test) {
    setFormData({
      title: test.title + ' (Copy)',
      moduleName: test.moduleName,
      description: test.description,
      testSteps: test.testSteps,
      expectedResult: test.expectedResult,
      actualResult: '',
      priority: test.priority,
      status: 'Pending'
    })
    setEditing(false)
    setSelectedId(null)
    setErrors({})
    setErrorMessage('')
    setShowForm(true)
  }

  function closeForm() {
    if (isSaving === false) {
      setShowForm(false)
    }
  }

  function handleFormChange(event) {
    const fieldName = event.target.name
    const fieldValue = event.target.value
    setErrorMessage('')
    setFormData({
      ...formData,
      [fieldName]: fieldValue
    })
    setErrors({
      ...errors,
      [fieldName]: ''
    })
  }

  function validateForm() {
    const newErrors = {}
    const requiredFields = ['title', 'moduleName', 'description', 'testSteps', 'expectedResult']

    requiredFields.forEach((fieldName) => {
      if (formData[fieldName].trim() === '') {
        newErrors[fieldName] = 'This field is required.'
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isSaving || validateForm() === false) {
      return
    }

    setIsSaving(true)
    const testCaseData = {
      title: formData.title.trim(),
      moduleName: formData.moduleName.trim(),
      description: formData.description.trim(),
      testSteps: formData.testSteps.trim(),
      expectedResult: formData.expectedResult.trim(),
      actualResult: formData.actualResult.trim(),
      priority: formData.priority,
      status: formData.status
    }

    if (editing === true) {
      testCaseData.createdAt = formData.createdAt
      axios.put('http://localhost:5000/testcases/' + selectedId, {
        ...testCaseData,
        id: selectedId
      })
        .then(() => {
          setShowForm(false)
          setSuccessMessage('Test case updated successfully!')
          setIsSaving(false)
          loadTestCases()
        })
        .catch(() => {
          setErrorMessage('Could not save the test case. Please check JSON Server.')
          setIsSaving(false)
        })
    } else {
      testCaseData.createdAt = new Date().toISOString()
      axios.post('http://localhost:5000/testcases', testCaseData)
        .then(() => {
          setShowForm(false)
          setSuccessMessage('Test case created successfully!')
          setIsSaving(false)
          loadTestCases()
        })
        .catch(() => {
          setErrorMessage('Could not save the test case. Please check JSON Server.')
          setIsSaving(false)
        })
    }
  }

  function deleteTestCase(test) {
    setDeleteTarget(test)
    setDeleteErrorMessage('')
  }

  function confirmDeleteTestCase() {
    if (deleteTarget === null || isDeleting) {
      return
    }

    setIsDeleting(true)
    axios.delete('http://localhost:5000/testcases/' + deleteTarget.id)
      .then(() => {
        setDeleteTarget(null)
        setIsDeleting(false)
        window.alert('Test case deleted successfully!')
        loadTestCases()
      })
      .catch(() => {
        setDeleteErrorMessage('Could not delete the test case. Please try again.')
        setIsDeleting(false)
      })
  }

  function cancelDeleteTestCase() {
    if (isDeleting === false) {
      setDeleteTarget(null)
      setDeleteErrorMessage('')
    }
  }

  function clearFilters() {
    setSearchText('')
    setModuleFilter('All')
    setStatusFilter('All')
    setPriorityFilter('All')
  }

  const filteredTestCases = testCases.filter((test) => {
    const searchValue = searchText.toLowerCase()
    const titleMatches = test.title.toLowerCase().includes(searchValue)
    const idMatches = String(test.id).toLowerCase().includes(searchValue)
    const searchMatches = titleMatches || idMatches
    const moduleMatches = moduleFilter === 'All' || test.moduleName === moduleFilter
    const statusMatches = statusFilter === 'All' || test.status === statusFilter
    const priorityMatches = priorityFilter === 'All' || test.priority === priorityFilter
    return searchMatches && moduleMatches && statusMatches && priorityMatches
  })

  const moduleNames = []
  testCases.forEach((test) => {
    if (moduleNames.includes(test.moduleName) === false) {
      moduleNames.push(test.moduleName)
    }
  })

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="content">
        <div className="page-heading">
          <h1>Test Case Management</h1>
          <button type="button" className="primary-button" onClick={openAddForm}>Add Test Case</button>
        </div>
        {errorMessage && !showForm && <p className="error-message">{errorMessage}</p>}

        <div className="filter-bar test-filter-bar">
          <input
            placeholder="Search by title or ID"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          <select value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)}>
            <option value="All">All Modules</option>
            {moduleNames.map((moduleName) => <option key={moduleName} value={moduleName}>{moduleName}</option>)}
          </select>
          <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="All">All Execution Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Passed">Passed</option>
            <option value="Failed">Failed</option>
          </select>
          <button type="button" className="secondary-button" onClick={clearFilters}>Clear Filters</button>
        </div>
        <p className="result-count">Showing {filteredTestCases.length} of {testCases.length} test cases</p>

        <section className="table-card">
          {isLoading ? (
            <p className="loading-message">Loading test cases...</p>
          ) : filteredTestCases.length === 0 ? (
            <p className="empty-message">No test cases match these filters.</p>
          ) : (
            <table>
              <thead>
                <tr><th>Test Case ID</th><th>Title</th><th>Module</th><th>Priority</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filteredTestCases.map((test) => (
                  <tr key={test.id}>
                    <td>{test.id}</td>
                    <td>{test.title}</td>
                    <td>{test.moduleName}</td>
                    <td><span className={'severity ' + test.priority.toLowerCase()}>{test.priority}</span></td>
                    <td><span className={'status ' + test.status.toLowerCase()}>{test.status}</span></td>
                    <td className="action-cell">
                      <Link className="table-link" to={'/testcases/' + test.id}>View</Link>
                      <button type="button" className="small-button" onClick={() => openEditForm(test)}>Edit</button>
                      <button type="button" className="small-button" onClick={() => duplicateTestCase(test)}>Duplicate</button>
                      <button type="button" className="delete-button" onClick={() => deleteTestCase(test)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>

      {showForm && (
        <TestCaseForm
          formData={formData}
          setFormData={handleFormChange}
          errors={errors}
          editing={editing}
          isSaving={isSaving}
          handleSubmit={handleSubmit}
          closeForm={closeForm}
        />
      )}
      {deleteTarget && (
        <DeleteConfirmPopup
          itemName={'test case "' + deleteTarget.title + '"'}
          errorMessage={deleteErrorMessage}
          isDeleting={isDeleting}
          confirmDelete={confirmDeleteTestCase}
          cancelDelete={cancelDeleteTestCase}
        />
      )}
      {successMessage && <SuccessPopup message={successMessage} closePopup={() => setSuccessMessage('')} />}
    </div>
  )
}

export default TestCases
