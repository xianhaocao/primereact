import { DocSectionCode } from '@/components/doc/common/docsectioncode';
import { DocSectionText } from '@/components/doc/common/docsectiontext';
import { useTheme } from '@/components/lib/themeswitch/ThemeSystem';
import { ThemeSwitch } from '@/components/lib/themeswitch/ThemeSwitch';

export function ThemeSwitchDoc(props) {
    const theme = useTheme();

    const code1 = {
        basic: `
import { ThemeProvider, useTheme } from 'primereact/themeswitch';
import { ThemeSwitch } from 'primereact/themeswitch';

// Wrap your app with ThemeProvider
function App() {
    return (
        <ThemeProvider>
            <ThemeSwitch />
            <AppContent />
        </ThemeProvider>
    );
}

// Use theme in components
function AppContent() {
    const { currentTheme, switchToLight, switchToDark, switchToCustom } = useTheme();
    return (
        <div>
            <button onClick={switchToLight}>Light Theme</button>
            <button onClick={switchToDark}>Dark Theme</button>
            <button onClick={() => switchToCustom({
                primaryColor: '#8B5CF6',
                // ... other theme variables
            })}>Custom Theme</button>
        </div>
    );
}
        `
    };

    const code2 = {
        basic: `
// Default light theme
{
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
}
        `
    };

    const code3 = {
        basic: `
// Default dark theme
{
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
        `
    };

    return (
        <>
            <DocSectionText {...props}>
                <h1>Theme Switch System</h1>
                <p>PrimeReact Theme Switch is a complete theme switching system that supports light/dark/custom modes, CSS variables, and theme persistence.</p>
            </DocSectionText>
            <div className="doc-section">
                <h2>Theme Switch Component</h2>
                <div className="card">
                    <ThemeSwitch />
                </div>
            </div>
            <DocSectionText>
                <h2>Getting Started</h2>
                <p>Wrap your app with ThemeProvider to enable theme switching for all PrimeReact components.</p>
            </DocSectionText>
            <DocSectionCode code={code1} hideToggleCode import hideStackBlitz />
            <DocSectionText>
                <h2>Default Themes</h2>
                <p>PrimeReact Theme Switch provides two default themes: light and dark.</p>
            </DocSectionText>
            <DocSectionCode code={code2} hideToggleCode import hideStackBlitz />
            <DocSectionCode code={code3} hideToggleCode import hideStackBlitz />
            <DocSectionText>
                <h2>Custom Themes</h2>
                <p>You can create custom themes by defining your own CSS variables. Use switchToCustom() method to apply a custom theme.</p>
            </DocSectionText>
            <DocSectionText>
                <h2>Theme Persistence</h2>
                <p>Theme Switch automatically saves the selected theme to localStorage, so the user's theme preference is preserved across sessions.</p>
            </DocSectionText>
        </>
    );
}
