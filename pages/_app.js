import { GTagManager } from '@/components/analytics/analytics';
import AppContentContext from '@/components/layout/appcontentcontext';
import Layout from '@/components/layout/layout';
import { PrimeReactProvider } from '@/components/lib/api/PrimeReactContext';
import { switchTheme } from '@/components/utils/utils';
import { ThemeManager } from '../components/lib/themeswitch';
import '@docsearch/css';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import { useState, useEffect } from 'react';
import '../styles/demo/demo.scss';
import '../styles/layout/layout.scss';
import '../public/styles/theme-variables.css';
import '../public/styles/component-themes.css';
import '../components/lib/themeswitch/ThemeSwitch.css';

function AppContent({ component: Component, pageProps }) {
    if (Component.getLayout) {
        return Component.getLayout(<Component {...pageProps} />);
    }

    return (
        <Layout>
            <Component {...pageProps} />
        </Layout>
    );
}

export default function MyApp({ Component, pageProps }) {
    const isProduction = process.env.NODE_ENV === 'production';
    const [darkMode, setDarkMode] = useState(false);
    const [theme, setTheme] = useState('lara-light-cyan');
    const [newsActive, setNewsActive] = useState(false);
    const [announcement, setAnnouncement] = useState(null);

    // Initialize theme system
    useEffect(() => {
        ThemeManager.init();
    }, []);

    const appState = {
        darkMode: darkMode,
        theme: theme,
        newsActive: newsActive,
        announcement: announcement,
        changeTheme: (newTheme, dark) => {
            if (newTheme !== theme) {
                switchTheme(theme, newTheme, 'theme-link', () => {
                    setDarkMode(dark);
                    setTheme(newTheme);
                });
            }
        },
        showNews: (message) => {
            setNewsActive(true);
            setAnnouncement(message);
        },
        hideNews: () => {
            setNewsActive(false);
        }
    };

    const primereactConfig = {
        ripple: true,
        hideOverlaysOnDocumentScrolling: false
    };

    return (
        <AppContentContext.Provider value={appState}>
            <PrimeReactProvider value={primereactConfig}>
                {isProduction && <GTagManager />}
                <AppContent component={Component} pageProps={pageProps} />
            </PrimeReactProvider>
        </AppContentContext.Provider>
    );
}
