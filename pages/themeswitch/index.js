import Head from 'next/head';
import ThemeSwitch from '@/components/lib/themeswitch/ThemeSwitch';
import { Button } from '@/components/lib/button/Button';
import { Card } from '@/components/lib/card/Card';
import { InputText } from '@/components/lib/inputtext/InputText';
import { DataTable } from '@/components/lib/datatable/DataTable';
import { Column } from '@/components/lib/column/Column';

const ThemeSwitchPage = () => {
    // Sample data for DataTable
    const products = [
        { id: 1, name: 'Product 1', price: 100 },
        { id: 2, name: 'Product 2', price: 200 },
        { id: 3, name: 'Product 3', price: 300 },
        { id: 4, name: 'Product 4', price: 400 },
        { id: 5, name: 'Product 5', price: 500 }
    ];

    return (
        <div>
            <Head>
                <title>Theme Switch - PrimeReact</title>
                <meta name="description" content="PrimeReact Theme Switch Demo" />
            </Head>
            <div className="doc">
                <div className="doc-main">
                    <div className="doc-intro">
                        <h1>Theme Switch</h1>
                        <p>A complete theme switching system for PrimeReact, supporting light/dark/custom modes.</p>
                    </div>
                    <div className="doc-section">
                        <h2>Theme Switch Component</h2>
                        <div className="card">
                            <ThemeSwitch />
                        </div>
                    </div>
                    <div className="doc-section">
                        <h2>PrimeReact Components with Theme Support</h2>
                        <div className="card">
                            <h3>Button</h3>
                            <Button label="Primary Button" className="p-button-primary mr-2" />
                            <Button label="Secondary Button" className="p-button-secondary" />
                        </div>
                        <div className="card mt-4">
                            <h3>Input</h3>
                            <InputText placeholder="Enter text" className="w-full" />
                        </div>
                        <div className="card mt-4">
                            <h3>Card</h3>
                            <Card title="Card Title">
                                <p className="m-0">Card content goes here.</p>
                            </Card>
                        </div>
                        <div className="card mt-4">
                            <h3>DataTable</h3>
                            <DataTable value={products}>
                                <Column field="id" header="ID" />
                                <Column field="name" header="Name" />
                                <Column field="price" header="Price" />
                            </DataTable>
                        </div>
                    </div>
                    <div className="doc-section">
                        <h2>Custom Theme Example</h2>
                        <div className="card">
                            <h3>Custom Theme JSON</h3>
                            <pre>
                                {
                                    primaryColor: '#8B5CF6',
                                    primaryColorText: '#FFFFFF',
                                    surface0: '#FFFFFF',
                                    surface50: '#F5F3FF',
                                    surface100: '#EDE9FE',
                                    surface200: '#DDD6FE',
                                    surface300: '#C4B5FD',
                                    surface400: '#A78BFA',
                                    surface500: '#8B5CF6',
                                    surface600: '#7C3AED',
                                    surface700: '#6D28D9',
                                    surface800: '#5B21B6',
                                    surface900: '#4C1D95',
                                    surfaceCard: '#FFFFFF',
                                    surfaceButton: '#FFFFFF',
                                    surfaceButtonHover: '#F5F3FF',
                                    surfaceInput: '#FFFFFF',
                                    borderColor: '#DDD6FE',
                                    textColor: '#4C1D95',
                                    textColorSecondary: '#6D28D9',
                                    shadow2: '0 2px 4px rgba(0, 0, 0, 0.1)',
                                    borderRadius: '0.375rem'
                                }
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ThemeSwitchPage;
