import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context'

export const antTheme = {
  token: {
    colorPrimary: '#6263ee',
    borderRadius: 7,
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  components: {
    Button: {
      colorPrimary: '#6263ee',
      colorPrimaryHover: '#7471f2',
      controlHeight: 40,
    },
    Input: {
      controlHeight: 40,
      borderRadius: 7,
      colorTextPlaceholder: '#9a9aa4',
    },
    Tabs: {
      colorPrimary: '#6263ee',
    },
  },
} satisfies ThemeConfig
