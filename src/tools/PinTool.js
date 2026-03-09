// import { StateNode, createShapeId } from '@tldraw/tldraw'

// export class PinTool extends StateNode {

//   static id = 'pin'

//   onPointerDown() {

//     const { editor } = this

//     const point = editor.inputs.currentPagePoint

//     const pinId = createShapeId()

//     editor.createShapes([
//       {
//         id: pinId,
//         type: 'geo',
//         x: point.x - 10,
//         y: point.y - 10,
//         props: {
//           geo: 'ellipse',
//           w: 20,
//           h: 20,
//           fill: 'solid',
//           color: 'red'
//         }
//       }
//     ])

//     const pinBounds = editor.getShapePageBounds(pinId)

//     const shapes = editor.getCurrentPageShapes()

//     const overlapping = shapes.filter(shape => {

//       if (shape.id === pinId) return false

//       const bounds = editor.getShapePageBounds(shape.id)

//       if (!bounds) return false

//       return editor.isShapeIntersectingBounds(shape, pinBounds)

//     })

//     if (overlapping.length > 0) {

//       editor.groupShapes([
//         pinId,
//         ...overlapping.map(s => s.id)
//       ])

//     }

//     editor.select(pinId)

//   }
// }

// latest
import { StateNode, createShapeId } from '@tldraw/tldraw'

export class PinTool extends StateNode {

  static id = 'pin'

  onPointerDown() {

    const { editor } = this

    const point = editor.inputs.currentPagePoint

    const pinId = createShapeId()

    editor.createShapes([
      {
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
    ])

    const pinBounds = editor.getShapePageBounds(pinId)

    if (!pinBounds) return

    const shapes = editor.getCurrentPageShapes()

    const overlapping = shapes.filter(shape => {

      if (shape.id === pinId) return false

      const bounds = editor.getShapePageBounds(shape.id)

      if (!bounds) return false

      return this.intersects(pinBounds, bounds)

    })

    if (overlapping.length >= 1) {

      editor.groupShapes([
        pinId,
        ...overlapping.map(s => s.id)
      ])

    }

    editor.select(pinId)

  }

  intersects(a, b) {

    return !(
      b.x > a.x + a.w ||
      b.x + b.w < a.x ||
      b.y > a.y + a.h ||
      b.y + b.h < a.y
    )

  }

}