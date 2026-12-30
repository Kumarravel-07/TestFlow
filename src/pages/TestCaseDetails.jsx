import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import Sidebar from '../components/Sidebar'
import TestCaseForm from '../components/TestCaseForm'
import SuccessPopup from '../components/SuccessPopup'

function TestCaseDetails() {
  const params = useParams()
  const navigate = useNavigate()
  const [testCase, setTestCase] = useState(null)
  const [actualResult, setActualResult] = useState('')
  const [showEditForm, setShowEditForm] = useState(false)
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    // The route ID tells JSON Server which test case to read.
    axios.get('http://localhost:5000/testcases/' + params.id)
      .then((response) => {
        setTestCase(response.data)
        setActualResult(response.data.actualResult || '')
        setFormData({ ...response.data })
        setIsLoading(false)
      })
      .catch(() => {
        setErrorMessage('Could not load this test case. Check JSON Server and the test case ID.')
        setIsLoading(false)
      })
  }, [params.id])

  function openEditForm() {
    setFormData({ ...testCase })
    setErrors({})
    setErrorMessage('')
    setShowEditForm(true)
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

  function updateTestCase(event) {
    event.preventDefault()
    const requiredFields = ['title', 'moduleName', 'description', 'testSteps', 'expectedResult']
    const newErrors = {}
    requiredFields.forEach((fieldName) => {
      if (formData[fieldName].trim() === '') {
        newErrors[fieldName] = 'This field is required.'
      }
    })
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0 || isSaving) {
      return
    }

    setIsSaving(true)
    axios.put('http://localhost:5000/testcases/' + params.id, {
      ...formData,
      title: formData.title.trim(),
      moduleName: formData.moduleName.trim(),
      description: formData.description.trim(),
      testSteps: formData.testSteps.trim(),
      expectedResult: formData.expectedResult.trim(),
      actualResult: formData.actualResult.trim()
    })
      .then((response) => {
        setTestCase(response.data)
        setActualResult(response.data.actualResult || '')
        setShowEditForm(false)
        setSuccessMessage('Test case updated successfully!')
        setIsSaving(false)
      })
      .catch(() => {
        setErrorMessage('Could not update the test case. Please check JSON Server.')
        setIsSaving(false)
      })
  }

  function updateExecutionStatus(status) {
    const resultText = actualResult.trim()
    if (status !== 'Pending' && resultText === '') {
      setErrorMessage('Enter the actual result before marking this test Passed or Failed.')
      return
    }
    if (isSaving) {
      return
    }

    const updatedTestCase = {
      ...testCase,
      actualResult: status === 'Pending' ? '' : resultText,
      status: status
    }

    setIsSaving(true)
    setErrorMessage('')
    axios.put('http://localhost:5000/testcases/' + params.id, updatedTestCase)
      .then((response) => {
        setTestCase(response.data)
        setActualResult(response.data.actualResult || '')
        setSuccessMessage(status === 'Pending'
          ? 'Test execution reset to Pending.'
          : 'Test case marked ' + status + ' successfully!')
        setIsSaving(false)
      })
      .catch(() => {
        setErrorMessage('Could not save the test result. Please check JSON Server.')
        setIsSaving(false)
      })
  }

  function reportDefect() {
    navigate('/defects?testCaseId=' + params.id)
  }

  if (isLoading) {
    return (
      <div className="app-layout">
        <Sidebar />
        <main className="content"><p className="loading-message">Loading test case...</p></main>
      </div>
    )
  }

  if (testCase === null) {
    return (
      <div className="app-layout">
        <Sidebar />
        <main className="content">
          <p className="error-message">{errorMessage}</p>
          <button type="button" className="secondary-button" onClick={() => navigate('/testcases')}>Back to Test Cases</button>
        </main>
      </div>
    )
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="content">
        <div className="page-heading">
          <h1>Test Case Details</h1>
          <div className="heading-actions">
            <button type="button" className="secondary-button" onClick={() => navigate('/testcases')}>Back</button>
            <button type="button" className="primary-button" onClick={openEditForm}>Edit Details</button>
          </div>
        </div>

        <section className="detail-card">
          <h2>{testCase.title}</h2>
          <p><strong>Test Case ID:</strong> {testCase.id}</p>
          <p><strong>Test Case Title:</strong> {testCase.title}</p>
          <p><strong>Module Name:</strong> {testCase.moduleName}</p>
          <p><strong>Priority:</strong> <span className={'severity ' + testCase.priority.toLowerCase()}>{testCase.priority}</span></p>
          <p><strong>Execution Status:</strong> <span className={'status ' + testCase.status.toLowerCase()}>{testCase.status}</span></p>
          <h3>Description</h3>
          <p>{testCase.description}</p>
          <h3>Test Steps</h3>
          <p className="preformatted">{testCase.testSteps}</p>
          <h3>Expected Result</h3>
          <p>{testCase.expectedResult}</p>
          <h3>Actual Result</h3>
          <textarea
            className="execution-result-input"
            value={actualResult}
            onChange={(event) => {
              setActualResult(event.target.value)
              setErrorMessage('')
            }}
            placeholder="Enter the result observed while running this test"
          />
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <div className="execution-actions">
            <button type="button" className="passed-button" onClick={() => updateExecutionStatus('Passed')} disabled={isSaving}>
              Mark Passed
            </button>
            <button type="button" className="delete-button" onClick={() => updateExecutionStatus('Failed')} disabled={isSaving}>
              Mark Failed
            </button>
            <button type="button" className="secondary-button" onClick={() => updateExecutionStatus('Pending')} disabled={isSaving}>
              Reset to Pending
            </button>
            {testCase.status === 'Failed' && (
              <button type="button" className="primary-button" onClick={reportDefect}>Report Defect</button>
            )}
          </div>
          {isSaving && <p className="loading-message">Saving changes...</p>}
        </section>
      </main>

      {showEditForm && (
        <TestCaseForm
          formData={formData}
          setFormData={handleFormChange}
          errors={errors}
          editing={true}
          isSaving={isSaving}
          handleSubmit={updateTestCase}
          closeForm={() => {
            if (isSaving === false) {
              setShowEditForm(false)
            }
          }}
        />
      )}
      {successMessage && <SuccessPopup message={successMessage} closePopup={() => setSuccessMessage('')} />}
    </div>
  )
}

export default TestCaseDetails
