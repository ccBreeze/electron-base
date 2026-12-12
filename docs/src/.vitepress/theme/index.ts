import { defineAsyncComponent } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { setupImageZoom } from './plugins/imageZoom'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component(
      'DrawioViewer',
      defineAsyncComponent(() => import('./components/DrawioViewer/index.vue'))
    )
  },
  setup() {
    setupImageZoom()
  },
} satisfies Theme
