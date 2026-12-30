function DefectForm(props) {
  function handleChange(event) {
    props.setFormData(event)
  }

  return (
    <div className="popup-overlay">
      <div className="popup-form">
        <h2>{props.editing ? 'Edit Defect' : 'Report Defect'}</h2>
        <form onSubmit={props.handleSubmit}>
          <label htmlFor="defect-title">Defect Title</label>
          <input id="defect-title" name="title" value={props.formData.title} onChange={handleChange} />
          {props.errors.title && <p className="field-error">{props.errors.title}</p>}

          <label htmlFor="defect-test-id">Related Test Case ID</label>
          <input id="defect-test-id" name="testCaseId" value={props.formData.testCaseId} onChange={handleChange} />
          {props.errors.testCaseId && <p className="field-error">{props.errors.testCaseId}</p>}

          <label htmlFor="defect-description">Description</label>
          <textarea id="defect-description" name="description" value={props.formData.description} onChange={handleChange} />
          {props.errors.description && <p className="field-error">{props.errors.description}</p>}

          <label htmlFor="defect-severity">Severity</label>
          <select id="defect-severity" name="severity" value={props.formData.severity} onChange={handleChange}>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <label htmlFor="defect-status">Status</label>
          <select id="defect-status" name="status" value={props.formData.status} onChange={handleChange}>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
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

export default DefectForm
