import React from 'react'

function Toolbar({ onToolSelect, onPDFUpload }) {

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) onPDFUpload(file)
  }

  return (
    <div className="toolbar">

      <button onClick={() => onToolSelect('pin')}>
        📍 Pin
      </button>

      <button onClick={() => onToolSelect('camera')}>
        📸 Camera
      </button>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileUpload}
      />

    </div>
  )
}

export default Toolbar