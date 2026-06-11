import { createApp } from 'vue'
import {
  Button,
  Checkbox,
  ConfigProvider,
  Dropdown,
  Input,
  Menu,
  Modal,
  Select,
  Tabs,
  Upload,
} from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import './style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)
app.use(ConfigProvider)
app.use(Button)
app.use(Checkbox)
app.use(Dropdown)
app.use(Input)
app.use(Menu)
app.use(Modal)
app.use(Select)
app.use(Tabs)
app.use(Upload)

app.mount('#app')
