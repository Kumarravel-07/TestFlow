function SuccessPopup(props) {
  return (
    <div className="popup-overlay">
      <div className="success-popup">
        <p>{props.message}</p>
        <button type="button" className="primary-button" onClick={props.closePopup}>OK</button>
      </div>
    </div>
  )
}

export default SuccessPopup
