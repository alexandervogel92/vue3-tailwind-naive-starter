import type { GlobalThemeOverrides } from 'naive-ui'

const themeOverrides: GlobalThemeOverrides = {
    Typography: {
        headerTextColor: 'var(--color-header)',
        h1FontSize:      '2.5rem',
        h1FontWeight:    '700',
    },
    common: {
        borderRadius: 'var(--radius-base)',
        fontFamily:   'var(--font-body)',
    },
}

export default themeOverrides
