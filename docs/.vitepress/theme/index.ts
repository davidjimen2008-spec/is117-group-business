import DefaultTheme from 'vitepress/theme'
import TutorFlow from './components/TutorFlow.vue'
import './global.css'
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('TutorFlow', TutorFlow)
  }
}
