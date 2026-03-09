import React, { useEffect } from 'react'
import { createShapeId } from '@tldraw/tldraw'

function PinTool({ editor, onClose }) {

  useEffect(() => {
    if (!editor) return

    const handlePointerDown = () => {

      const point = editor.inputs.currentPagePoint

      const pinId = createShapeId()

      const pinShape = {
        id: pinId,
        type: 'geo',
        x: point.x - 10,
        y: point.y - 10,
        props: {
          geo: 'ellipse',
          w: 20,
          h: 20,
          fill: 'solid',
          color: 'red'
        }
      }

      editor.createShapes([pinShape])

      const pinBounds = editor.getShapePageBounds(pinId)

      const shapes = editor.getCurrentPageShapes()

      const overlapping = shapes.filter(shape => {
        if (shape.id === pinId) return false

        const bounds = editor.getShapePageBounds(shape.id)
        if (!bounds) return false

        return !(
          bounds.x > pinBounds.x + pinBounds.w ||
          bounds.x + bounds.w < pinBounds.x ||
          bounds.y > pinBounds.y + pinBounds.h ||
          bounds.y + bounds.h < pinBounds.y
        )
      })

      if (overlapping.length > 0) {
        editor.groupShapes([
          pinId,
          ...overlapping.map(s => s.id)
        ])
      }

      editor.select(pinId)
    }

    editor.on('pointer_down', handlePointerDown)

    editor.setCursor({ type: 'cross', rotation: 0 })

    return () => {
      editor.off('pointer_down', handlePointerDown)
      editor.setCursor({ type: 'default', rotation: 0 })
    }

  }, [editor])

  return (
    <div className="tool-overlay">
      <div className="tool-instructions">
        <p>📍 Pin Tool Active</p>
        <button onClick={onClose}>✕</button>
      </div>
    </div>
  )
}

export default PinTool