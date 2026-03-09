import { StateNode } from '@tldraw/tldraw'

export class CameraTool extends StateNode {

  static id = 'camera'

  startPoint = null

  onPointerDown() {
    this.startPoint = this.editor.inputs.currentPagePoint
  }

  async onPointerUp() {

    const endPoint = this.editor.inputs.currentPagePoint

    const bounds = {
      x: Math.min(this.startPoint.x, endPoint.x),
      y: Math.min(this.startPoint.y, endPoint.y),
      w: Math.abs(endPoint.x - this.startPoint.x),
      h: Math.abs(endPoint.y - this.startPoint.y)
    }

    const blob = await this.editor.toImage({
      bounds,
      format: 'png',
      scale: 2
    })

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'capture.png'
    link.click()

    URL.revokeObjectURL(url)

    this.startPoint = null
  }

}