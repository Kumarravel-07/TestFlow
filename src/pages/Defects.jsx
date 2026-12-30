import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Sidebar from '../components/Sidebar'
import DefectForm from '../components/DefectForm'
import DeleteConfirmPopup from '../components/DeleteConfirmPopup'
import SuccessPopup from '../components/SuccessPopup'

const emptyForm = {
  title: '',
  testCaseId: '',
  description: '',
  severity: 'Medium',
  status: 'Open'
}

function Defects() {
  const [defects, setDefects] = useState([])
  const [searchText, setSearchText] = useState('')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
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
    const queryText = window.location.search
    let relatedTestCaseId = ''
    if (queryText.includes('testCaseId=')) {
      relatedTestCaseId = queryText.replace('?testCaseId=', '')
    }

    axios.get('http://localhost:5000/defects')
      .then((defectResponse) => {
        setDefects(defectResponse.data)

        if (relatedTestCaseId === '') {
          setIsLoading(false)
          return
        }

        axios.get('http://localhost:5000/testcases/' + relatedTestCaseId)
          .then((testResponse) => {
            const matchingDefects = defectResponse.data.filter((defect) => {
              return String(defect.testCaseId) === String(relatedTestCaseId)
                && defect.status !== 'Resolved'
            })

            if (matchingDefects.length > 0) {
              setErrorMessage('An unresolved defect already exists for this test case.')
              setIsLoading(false)
              return
            }

            const test = testResponse.data
            setFormData({
              title: 'Issue: ' + test.title,
              testCaseId: String(test.id),
              description: 'Expected Result: ' + test.expectedResult + '\n\nActual Result: ' + test.actualResult,
              severity: 'Medium',
              status: 'Open'
            })
            setErrors({})
            setShowForm(true)
            setIsLoading(false)
          })
          .catch(() => {
            setErrorMessage('Could not load the related test case. Please check its ID.')
            setIsLoading(false)
          })
      })
      .catch(() => {
        setErrorMessage('JSON Server is unavailable. Please start it on port 5000.')
        setIsLoading(false)
      })
  }, [])

  function loadDefects() {
    setIsLoading(true)
    axios.get('http://localhost:5000/defects')
      .then((response) => {
        setDefects(response.data)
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

  function openEditForm(defect) {
    setFormData({ ...defect })
    setEditing(true)
    setSelectedId(defect.id)
    setErrors({})
    setErrorMessage('')
    setShowForm(true)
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
    const requiredFields = ['title', 'testCaseId', 'description']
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
    if (isLoading) {
      setErrorMessage('Please wait for the defects to finish loading.')
      return
    }
    if (isSaving || validateForm() === false) {
      return
    }

    const defectData = {
      title: formData.title.trim(),
      testCaseId: formData.testCaseId.trim(),
      description: formData.description.trim(),
      severity: formData.severity,
      status: formData.status
    }

    if (editing === false) {
      const existingIssue = defects.filter((defect) => {
        return String(defect.testCaseId) === defectData.testCaseId
          && defect.status !== 'Resolved'
      })
      if (existingIssue.length > 0) {
        setErrorMessage('An unresolved defect already exists for this test case.')
        return
      }
    }

    setIsSaving(true)
    if (editing === true) {
      axios.put('http://localhost:5000/defects/' + selectedId, {
        ...defectData,
        id: selectedId
      })
        .then(() => {
          setShowForm(false)
          setSuccessMessage('Defect updated successfully!')
          setIsSaving(false)
          loadDefects()
        })
        .catch(() => {
          setErrorMessage('Could not save the defect. Please check JSON Server.')
          setIsSaving(false)
        })
    } else {
      axios.post('http://localhost:5000/defects', defectData)
        .then(() => {
          setShowForm(false)
          setSuccessMessage('Defect reported successfully!')
          setIsSaving(false)
          loadDefects()
        })
        .catch(() => {
          setErrorMessage('Could not save the defect. Please check JSON Server.')
          setIsSaving(false)
        })
    }
  }

  function deleteDefect(defect) {
    setDeleteTarget(defect)
    setDeleteErrorMessage('')
  }

  function confirmDeleteDefect() {
    if (deleteTarget === null || isDeleting) {
      return
    }

    setIsDeleting(true)
    axios.delete('http://localhost:5000/defects/' + deleteTarget.id)
      .then(() => {
        setDeleteTarget(null)
        setIsDeleting(false)
        window.alert('Defect deleted successfully!')
        loadDefects()
      })
      .catch(() => {
        setDeleteErrorMessage('Could not delete the defect. Please try again.')
        setIsDeleting(false)
      })
  }

  function cancelDeleteDefect() {
    if (isDeleting === false) {
      setDeleteTarget(null)
      setDeleteErrorMessage('')
    }
  }

  function clearFilters() {
    setSearchText('')
    setSeverityFilter('All')
    setStatusFilter('All')
  }

  const filteredDefects = defects.filter((defect) => {
    const searchValue = searchText.toLowerCase()
    const titleMatches = defect.title.toLowerCase().includes(searchValue)
    const idMatches = String(defect.id).toLowerCase().includes(searchValue)
    const searchMatches = titleMatches || idMatches
    const severityMatches = severityFilter === 'All' || defect.severity === severityFilter
    const statusMatches = statusFilter === 'All' || defect.status === statusFilter
    return searchMatches && severityMatches && statusMatches
  })

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="content">
        <div className="page-heading">
          <h1>Defect Management</h1>
          <button type="button" className="primary-button" onClick={openAddForm}>Add Defect</button>
        </div>
        {errorMessage && !showForm && <p className="error-message">{errorMessage}</p>}

        <div className="filter-bar defect-filter-bar">
          <input
            placeholder="Search by defect title or ID"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          <select value={severityFilter} onChange={(event) => setSeverityFilter(event.target.value)}>
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          <button type="button" className="secondary-button" onClick={clearFilters}>Clear Filters</button>
        </div>

        <section className="table-card">
          {isLoading ? (
            <p className="loading-message">Loading defects...</p>
          ) : filteredDefects.length === 0 ? (
            <p className="empty-message">No defects match these filters.</p>
          ) : (
            <table>
              <thead>
                <tr><th>ID</th><th>Defect Title</th><th>Related Test Case</th><th>Severity</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filteredDefects.map((defect) => (
                  <tr key={defect.id}>
                    <td>{defect.id}</td>
                    <td>{defect.title}</td>
                    <td><Link to={'/testcases/' + defect.testCaseId}>{defect.testCaseId}</Link></td>
                    <td><span className={'severity ' + defect.severity.toLowerCase()}>{defect.severity}</span></td>
                    <td><span className={'status ' + defect.status.toLowerCase().replace(' ', '-')}>{defect.status}</span></td>
                    <td className="action-cell">
                      <button type="button" className="small-button" onClick={() => openEditForm(defect)}>Edit</button>
                      <button type="button" className="delete-button" onClick={() => deleteDefect(defect)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>

      {showForm && (
        <DefectForm
          formData={formData}
          setFormData={handleFormChange}
          errors={errors}
          editing={editing}
          isSaving={isSaving}
          handleSubmit={handleSubmit}
          closeForm={() => {
            if (isSaving === false) {
              setShowForm(false)
            }
          }}
        />
      )}
      {deleteTarget && (
        <DeleteConfirmPopup
          itemName={'defect "' + deleteTarget.title + '"'}
          errorMessage={deleteErrorMessage}
          isDeleting={isDeleting}
          confirmDelete={confirmDeleteDefect}
          cancelDelete={cancelDeleteDefect}
        />
      )}
      {successMessage && <SuccessPopup message={successMessage} closePopup={() => setSuccessMessage('')} />}
    </div>
  )
}

export default Defects
