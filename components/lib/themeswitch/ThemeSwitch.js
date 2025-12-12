import React, { useState, useEffect } from 'react';
import { useContext } from 'react';
import { useTheme } from './ThemeSystem';
import { classNames } from '../utils/Utils';
import { ComponentBase } from '../componentbase/ComponentBase';

const ThemeSwitch = (props) => {
    const { currentTheme, switchToLight, switchToDark, switchToCustom } = useTheme();
    const [customThemeInput, setCustomThemeInput] = useState('');

    // Load saved custom theme from localStorage on mount
    useEffect(() => {
        const savedCustomTheme = localStorage.getItem('primereact-custom-theme');
        if (savedCustomTheme) {
            setCustomThemeInput(savedCustomTheme);
        }
    }, []);

    // Handle mode change
    const handleModeChange = (newMode) => {
        if (newMode === 'light') {
            switchToLight();
        } else if (newMode === 'dark') {
            switchToDark();
        } else if (newMode === 'custom' && customThemeInput) {
            try {
                const theme = JSON.parse(customThemeInput);
                switchToCustom(theme);
            } catch (error) {
                console.error('Invalid custom theme JSON:', error);
            }
        }
    };

    // Handle custom theme change
    const handleCustomThemeChange = (event) => {
        setCustomThemeInput(event.target.value);
        // Apply custom theme immediately when in custom mode
        if (currentTheme === 'custom') {
            try {
                const theme = JSON.parse(event.target.value);
                switchToCustom(theme);
            } catch (error) {
                console.error('Invalid custom theme JSON:', error);
            }
        }
    };

    // Render the theme switch component
    return (
        <div className="p-theme-switch">
            <div className="p-theme-switch-modes">
                <button
                    className={classNames('p-theme-switch-mode-btn', { 'p-active': currentTheme === 'light' })}
                    onClick={() => handleModeChange('light')}
                >
                    Light
                </button>
                <button
                    className={classNames('p-theme-switch-mode-btn', { 'p-active': currentTheme === 'dark' })}
                    onClick={() => handleModeChange('dark')}
                >
                    Dark
                </button>
                <button
                    className={classNames('p-theme-switch-mode-btn', { 'p-active': currentTheme === 'custom' })}
                    onClick={() => handleModeChange('custom')}
                >
                    Custom
                </button>
            </div>
            {currentTheme === 'custom' && (
                <div className="p-theme-switch-custom">
                    <input
                        type="text"
                        className="p-inputtext"
                        value={customThemeInput}
                        onChange={handleCustomThemeChange}
                        placeholder="Enter custom theme JSON"
                    />
                </div>
            )}
        </div>
    );
};

// Export the component
export default ThemeSwitch;
