function TestCaseForm(props) {
  function handleChange(event) {
    props.setFormData(event)
  }

  return (
    <div className="popup-overlay">
      <div className="popup-form">
        <h2>{props.editing ? 'Edit Test Case' : 'Add Test Case'}</h2>
        <form onSubmit={props.handleSubmit}>
          <label htmlFor="test-title">Test Case Title</label>
          <input id="test-title" name="title" value={props.formData.title} onChange={handleChange} />
          {props.errors.title && <p className="field-error">{props.errors.title}</p>}

          <label htmlFor="test-module">Module Name</label>
          <input id="test-module" name="moduleName" value={props.formData.moduleName} onChange={handleChange} />
          {props.errors.moduleName && <p className="field-error">{props.errors.moduleName}</p>}

          <label htmlFor="test-description">Description</label>
          <textarea id="test-description" name="description" value={props.formData.description} onChange={handleChange} />
          {props.errors.description && <p className="field-error">{props.errors.description}</p>}

          <label htmlFor="test-steps">Test Steps</label>
          <textarea id="test-steps" name="testSteps" value={props.formData.testSteps} onChange={handleChange} />
          {props.errors.testSteps && <p className="field-error">{props.errors.testSteps}</p>}

          <label htmlFor="test-expected">Expected Result</label>
          <textarea id="test-expected" name="expectedResult" value={props.formData.expectedResult} onChange={handleChange} />
          {props.errors.expectedResult && <p className="field-error">{props.errors.expectedResult}</p>}

          <label htmlFor="test-actual">Actual Result</label>
          <textarea id="test-actual" name="actualResult" value={props.formData.actualResult} onChange={handleChange} />

          <label htmlFor="test-priority">Priority</label>
          <select id="test-priority" name="priority" value={props.formData.priority} onChange={handleChange}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <label htmlFor="test-status">Execution Status</label>
          <select id="test-status" name="status" value={props.formData.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="Passed">Passed</option>
            <option value="Failed">Failed</option>
          </select>

          {props.errorMessage && <p className="error-message">{props.errorMessage}</p>}
          <div className="form-buttons">
            <button type="submit" className="primary-button" disabled={props.isSaving}>
              {props.isSaving ? 'Saving...' : 'Save'}
            </button>
            <button type="button" className="secondary-button" onClick={props.closeForm} disabled={props.isSaving}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TestCaseForm
