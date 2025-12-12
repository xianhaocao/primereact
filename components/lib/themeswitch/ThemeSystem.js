import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Theme Context
const ThemeContext = createContext();

// Default themes
const defaultThemes = {
    light: {
        primaryColor: '#3B82F6',
        primaryColorText: '#FFFFFF',
        surface0: '#FFFFFF',
        surface50: '#F8FAFC',
        surface100: '#F1F5F9',
        surface200: '#E2E8F0',
        surface300: '#CBD5E1',
        surface400: '#94A3B8',
        surface500: '#64748B',
        surface600: '#475569',
        surface700: '#334155',
        surface800: '#1E293B',
        surface900: '#0F172A',
        surfaceCard: '#FFFFFF',
        surfaceButton: '#FFFFFF',
        surfaceButtonHover: '#F8FAFC',
        surfaceInput: '#FFFFFF',
        borderColor: '#E2E8F0',
        textColor: '#0F172A',
        textColorSecondary: '#475569',
        shadow2: '0 2px 4px rgba(0, 0, 0, 0.1)',
        borderRadius: '0.375rem'
    },
    dark: {
        primaryColor: '#60A5FA',
        primaryColorText: '#FFFFFF',
        surface0: '#0F172A',
        surface50: '#1E293B',
        surface100: '#334155',
        surface200: '#475569',
        surface300: '#64748B',
        surface400: '#94A3B8',
        surface500: '#CBD5E1',
        surface600: '#E2E8F0',
        surface700: '#F1F5F9',
        surface800: '#F8FAFC',
        surface900: '#FFFFFF',
        surfaceCard: '#0F172A',
        surfaceButton: '#334155',
        surfaceButtonHover: '#475569',
        surfaceInput: '#334155',
        borderColor: '#475569',
        textColor: '#F8FAFC',
        textColorSecondary: '#CBD5E1',
        shadow2: '0 2px 4px rgba(0, 0, 0, 0.3)',
        borderRadius: '0.375rem'
    }
};

// Theme Provider Component
export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState('light');
    const [customTheme, setCustomTheme] = useState({});

    // Load saved theme from localStorage on mount
    useEffect(() => {
        const savedTheme = localStorage.getItem('primereact-current-theme');
        const savedCustomTheme = localStorage.getItem('primereact-custom-theme');
        if (savedTheme) {
            setCurrentTheme(savedTheme);
            applyTheme(savedTheme === 'custom' ? JSON.parse(savedCustomTheme) : defaultThemes[savedTheme]);
        }
        if (savedCustomTheme) {
            setCustomTheme(JSON.parse(savedCustomTheme));
        }
    }, []);

    // Save theme to localStorage when currentTheme changes
    useEffect(() => {
        localStorage.setItem('primereact-current-theme', currentTheme);
        if (currentTheme === 'custom') {
            localStorage.setItem('primereact-custom-theme', JSON.stringify(customTheme));
        }
    }, [currentTheme, customTheme]);

    // Apply theme to root element
    const applyTheme = (theme) => {
        const root = document.documentElement;
        Object.keys(theme).forEach((key) => {
            root.style.setProperty(`--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`, theme[key]);
        });
        // Set data-theme attribute for CSS-based theme switching
        root.setAttribute('data-theme', currentTheme === 'custom' ? 'dark' : currentTheme);
    };

    // Switch to light theme
    const switchToLight = () => {
        setCurrentTheme('light');
        applyTheme(defaultThemes.light);
    };

    // Switch to dark theme
    const switchToDark = () => {
        setCurrentTheme('dark');
        applyTheme(defaultThemes.dark);
    };

    // Switch to custom theme
    const switchToCustom = (theme) => {
        setCurrentTheme('custom');
        setCustomTheme(theme);
        applyTheme(theme);
    };

    // Get current theme
    const getCurrentTheme = () => {
        return currentTheme === 'custom' ? customTheme : defaultThemes[currentTheme];
    };

    // Export theme context value
    const themeContextValue = {
        currentTheme,
        customTheme,
        switchToLight,
        switchToDark,
        switchToCustom,
        getCurrentTheme
    };

    return (
        <ThemeContext.Provider value={themeContextValue}>
            {children}
        </ThemeContext.Provider>
    );
};

// Custom hook to use theme context
export const useTheme = () => {
    return useContext(ThemeContext);
};

// Export default theme context
export default ThemeContext;
