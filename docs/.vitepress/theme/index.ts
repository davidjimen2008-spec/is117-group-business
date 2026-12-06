import DefaultTheme from 'vitepress/theme'
import TutorFlow from './components/TutorFlow.vue'
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('TutorFlow', TutorFlow)
  }
}
