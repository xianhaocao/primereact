import { ObjectUtils } from '../utils/utils.js';

export class ThemeManager {
    static defaultThemes = {
        light: {
            name: 'light',
            label: 'Light',
            variables: {
                '--primary-color': '#2196F3',
                '--background-color': '#ffffff',
                '--text-color': '#333333',
                '--border-color': '#e0e0e0',
                '--hover-color': '#f5f5f5',
                '--shadow-color': 'rgba(0, 0, 0, 0.1)'
            }
        },
        dark: {
            name: 'dark',
            label: 'Dark',
            variables: {
                '--primary-color': '#64B5F6',
                '--background-color': '#121212',
                '--text-color': '#ffffff',
                '--border-color': '#333333',
                '--hover-color': '#212121',
                '--shadow-color': 'rgba(0, 0, 0, 0.3)'
            }
        }
    };

    static getTheme(themeName) {
        return this.defaultThemes[themeName] || this.defaultThemes.light;
    }

    static setTheme(themeName) {
        const theme = this.getTheme(themeName);
        
        // Only apply theme in browser environment
        if (typeof window !== 'undefined' && window.document && window.localStorage) {
            const root = document.documentElement;

            // Apply CSS variables
            Object.keys(theme.variables).forEach((key) => {
                root.style.setProperty(key, theme.variables[key]);
            });

            // Store theme in localStorage
            localStorage.setItem('primereact-theme', themeName);

            // Dispatch custom event
            const event = new CustomEvent('primereact-theme-change', { detail: themeName });
            window.dispatchEvent(event);
        }

        return theme;
    }

    static getStoredTheme() {
        if (typeof window !== 'undefined' && window.localStorage) {
            const storedTheme = localStorage.getItem('primereact-theme');
            return storedTheme || 'light';
        }
        return 'light';
    }

    static registerTheme(theme) {
        this.defaultThemes[theme.name] = theme;
    }

    static init() {
        const storedTheme = this.getStoredTheme();
        this.setTheme(storedTheme);
    }
}
