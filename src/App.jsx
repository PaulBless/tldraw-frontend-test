import React, { useState, useCallback } from 'react'
import { Tldraw } from '@tldraw/tldraw'
import '@tldraw/tldraw/tldraw.css'

import Toolbar from './components/Toolbar'
import PDFViewer from './components/PDFViewer'
import { usePDF } from './hooks/usePDF'

import { PinTool } from './tools/PinTool'
import { CameraTool } from './tools/CameraTool'

function App() {
  const [editor, setEditor] = useState(null)
  const { pdfDoc, currentPage, loadPDF, changePage } = usePDF()

  const handleMount = useCallback((editorInstance) => {
    setEditor(editorInstance)
  }, [])

  const handleToolSelect = useCallback((tool) => {
    if (!editor) return
    editor.setCurrentTool(tool)
  }, [editor])

  return (
    <div className="app">

      <Toolbar
        onToolSelect={handleToolSelect}
        onPDFUpload={loadPDF}
      />

      <div className="app-container">

        {pdfDoc && (
          <PDFViewer
            pdfDoc={pdfDoc}
            currentPage={currentPage}
            onPageChange={changePage}
          />
        )}

        <Tldraw
          onMount={handleMount}
          tools={[PinTool, CameraTool]}
        />

      </div>

    </div>
  )
}

export default App