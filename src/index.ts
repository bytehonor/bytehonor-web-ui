import './styles/index.css'
import type { App, Plugin } from 'vue'
import * as components from './components'

export * from './components'
export { messager } from './utils/messager'

const install = (app: App) => {
  Object.values(components).forEach((component: any) => {
    if (component && typeof component === 'object' && component.name) {
      app.component(component.name, component)
    }
  })
}

export const ByteUI: Plugin = { install }

export default ByteUI
