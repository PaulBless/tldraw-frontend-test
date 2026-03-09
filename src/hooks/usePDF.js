import { useState, useCallback } from 'react'
import * as pdfjs from 'pdfjs-dist'

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`

export function usePDF() {
  const [pdfDoc, setPdfDoc] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const loadPDF = useCallback(async (file) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise
      setPdfDoc(pdf)
      setTotalPages(pdf.numPages)
      setCurrentPage(1)
      console.log('PDF loaded, pages:', pdf.numPages)
    } catch (err) {
      setError('Failed to load PDF')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const changePage = useCallback((page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }, [totalPages])

  return {
    pdfDoc,
    currentPage,
    totalPages,
    isLoading,
    error,
    loadPDF,
    changePage
  }
}