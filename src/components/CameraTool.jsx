import React, { useEffect, useRef, useState } from 'react'
import { createShapeId } from '@tldraw/tldraw'

function CameraTool({ editor, onClose }) {

  const startPoint = useRef(null)
  const shapeId = useRef(null)

  const [bounds, setBounds] = useState(null)

  useEffect(() => {
    if (!editor) return

    const handlePointerDown = () => {

      const point = editor.inputs.currentPagePoint

      startPoint.current = point

      const id = createShapeId()

      shapeId.current = id

      editor.createShapes([{
        id,
        type: 'geo',
        x: point.x,
        y: point.y,
        props: {
          geo: 'rectangle',
          dash: 'dashed',
          fill: 'none',
          w: 1,
          h: 1
        }
      }])
    }

    const handlePointerMove = () => {

      if (!startPoint.current) return

      const current = editor.inputs.currentPagePoint

      const x = Math.min(startPoint.current.x, current.x)
      const y = Math.min(startPoint.current.y, current.y)

      const w = Math.abs(current.x - startPoint.current.x)
      const h = Math.abs(current.y - startPoint.current.y)

      editor.updateShapes([{
        id: shapeId.current,
        type: 'geo',
        x,
        y,
        props: {
          geo: 'rectangle',
          dash: 'dashed',
          fill: 'none',
          w,
          h
        }
      }])

      setBounds({ x, y, w, h })
    }

    const handlePointerUp = () => {
      startPoint.current = null
    }

    editor.on('pointer_down', handlePointerDown)
    editor.on('pointer_move', handlePointerMove)
    editor.on('pointer_up', handlePointerUp)

    editor.setCursor({ type: 'cross', rotation: 0 })

    return () => {
      editor.off('pointer_down', handlePointerDown)
      editor.off('pointer_move', handlePointerMove)
      editor.off('pointer_up', handlePointerUp)

      editor.setCursor({ type: 'default', rotation: 0 })
    }

  }, [editor])

  const exportImage = async () => {

    if (!bounds) return

    const blob = await editor.toImage({
      bounds,
      format: 'png',
      scale: 2
    })

    const url = URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url
    a.download = 'capture.png'
    a.click()

    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="tool-overlay">
        <p>📸 Drag to capture</p>
        <button onClick={onClose}>✕</button>
      </div>

      {bounds && (
        <div className="crop-controls">
          <button onClick={() => setBounds(null)}>
            Cancel
          </button>

          <button onClick={exportImage}>
            Export PNG
          </button>
        </div>
      )}
    </>
  )
}

export default CameraTool