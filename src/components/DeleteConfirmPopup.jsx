function DeleteConfirmPopup(props) {
  return (
    <div className="popup-overlay">
      <div className="confirm-popup">
        <h2>Confirm Delete</h2>
        <p>Are you sure you want to delete {props.itemName}?</p>
        {props.errorMessage && <p className="error-message">{props.errorMessage}</p>}
        <div className="form-buttons">
          <button
            type="button"
            className="delete-button"
            onClick={props.confirmDelete}
            disabled={props.isDeleting}
          >
            {props.isDeleting ? 'Deleting...' : 'Delete'}
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={props.cancelDelete}
            disabled={props.isDeleting}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmPopup
