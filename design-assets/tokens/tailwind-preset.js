/**
 * ExamON Design System — Tailwind CSS Preset (v2.0.291)
 * Includes ExamON's signature `(pointer: fine)` responsive desktop gate
 * so smartphones & tablets stay in native Mobile UI even in landscape mode.
 */
module.exports = {
  theme: {
    screens: {
      sm: '640px',
      md: { raw: '(pointer: fine) and (min-width: 768px)' },
      lg: { raw: '(pointer: fine) and (min-width: 1024px)' },
      xl: { raw: '(pointer: fine) and (min-width: 1280px)' },
      '2xl': { raw: '(pointer: fine) and (min-width: 1536px)' }
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        jakarta: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'sans-serif'],
        brand: ['Roboto Slab', 'Rockwell', 'Arvo', 'Georgia', 'serif'],
        display: ['Playfair Display', 'Merriweather', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        arabic: ['Amiri', 'Traditional Arabic', 'Scheherazade New', 'serif']
      },
      colors: {
        examon: {
          primary: '#4f46e5',
          primaryDark: '#4338ca',
          royal: '#2b369e',
          gold: '#d97706',
          goldLight: '#fbbf24',
          surface: '#f8fafc',
          obsidian: '#090d16'
        }
      },
      borderRadius: {
        'menu-icon': '16px',
        'menu-card': '20px',
        'ios-dock': '28px',
        'login-card': '28px'
      },
      boxShadow: {
        'ex-card': '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02)',
        'ex-menu': '0 4px 14px -3px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)',
        'ex-cta': '0 10px 25px -3px rgba(79, 70, 229, 0.45), 0 4px 6px -2px rgba(79, 70, 229, 0.2)',
        'ex-dock': '0 16px 36px -6px rgba(15, 23, 42, 0.16), 0 4px 14px -2px rgba(15, 23, 42, 0.08), inset 0 1px 1px 0 rgba(255, 255, 255, 0.95)'
      }
    }
  }
};
