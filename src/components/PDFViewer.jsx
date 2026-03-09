import React, { useState, useEffect, useCallback } from 'react'
// import * as pdfjs from 'pdfjs-dist'

function PDFViewer({ pdfDoc, currentPage, onPageChange }) {
  const [pageImage, setPageImage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const renderPage = useCallback(async (pageNumber) => {
    if (!pdfDoc) return null

    setIsLoading(true)
    setError(null)

    try {
      const page = await pdfDoc.getPage(pageNumber)
      const viewport = page.getViewport({ scale: 1.5 })
      
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d')
      canvas.width = viewport.width
      canvas.height = viewport.height

      await page.render({
        canvasContext: context,
        viewport: viewport
      }).promise

      return canvas.toDataURL()
    } catch (err) {
      setError('Failed to render page')
      console.error(err)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [pdfDoc])

  useEffect(() => {
    let mounted = true

    if (pdfDoc) {
    //   renderPage(currentPage).then(setPageImage)
        renderPage(currentPage).then(img => {
        if (mounted) setPageImage(img)
        })
    }

    return () => {
        mounted = false
    }

  }, [pdfDoc, currentPage, renderPage])

  if (!pdfDoc) return null

  return (
    <div className="pdf-viewer">
      <div className="pdf-header">
        <h3>PDF Viewer</h3>
        {isLoading && <span className="loading">Loading...</span>}
      </div>

      {error && <div className="error">{error}</div>}

      {pageImage && (
        <div className="pdf-page">
          <img src={pageImage} alt={`PDF Page ${currentPage}`} />
        </div>
      )}

      <div className="pdf-controls">
        <button 
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          ← Prev
        </button>
        <span>{currentPage} / {pdfDoc.numPages}</span>
        <button 
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= pdfDoc.numPages}
        >
          Next →
        </button>
      </div>
    </div>
  )
}

export default PDFViewer