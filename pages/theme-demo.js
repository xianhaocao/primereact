import React from 'react';
import { ThemeSwitch } from '../components/lib/themeswitch';
import { Button } from '../components/lib/button/Button.js';
import { Card } from '../components/lib/card/Card.js';
import { InputText } from '../components/lib/inputtext/InputText.js';
import { Checkbox } from '../components/lib/checkbox/Checkbox.js';
import { Dropdown } from '../components/lib/dropdown/Dropdown.js';
import { DataTable } from '../components/lib/datatable/DataTable.js';
import { Column } from '../components/lib/column/Column.js';

const ThemeDemo = () => {
    const users = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
        { id: 3, name: 'Bob Brown', email: 'bob.brown@example.com' }
    ];

    const dropdownOptions = [
        { label: 'Option 1', value: 1 },
        { label: 'Option 2', value: 2 },
        { label: 'Option 3', value: 3 }
    ];

    return (
        <div className="p-grid p-m-4">
            <div className="p-col-12">
                <h1>PrimeReact Theme Switch Demo</h1>
                <p>Try switching between light and dark themes to see how components adapt.</p>
            </div>

            <div className="p-col-12">
                <div className="p-d-flex p-jc-center p-mb-4">
                    <ThemeSwitch />
                </div>
            </div>

            <div className="p-col-12 p-md-6">
                <Card title="Button Component">
                    <div className="p-d-flex p-gap-2">
                        <Button label="Primary" severity="primary" />
                        <Button label="Secondary" severity="secondary" />
                        <Button label="Success" severity="success" />
                        <Button label="Info" severity="info" />
                        <Button label="Warning" severity="warning" />
                        <Button label="Danger" severity="danger" />
                    </div>
                </Card>
            </div>

            <div className="p-col-12 p-md-6">
                <Card title="Input Components">
                    <div className="p-d-flex p-gap-2 p-mb-2">
                        <InputText placeholder="Enter text" />
                        <Checkbox label="Check me" />
                        <Dropdown options={dropdownOptions} placeholder="Select an option" />
                    </div>
                </Card>
            </div>

            <div className="p-col-12">
                <Card title="Data Table">
                    <DataTable value={users}>
                        <Column field="id" header="ID" />
                        <Column field="name" header="Name" />
                        <Column field="email" header="Email" />
                    </DataTable>
                </Card>
            </div>

            <div className="p-col-12">
                <Card title="Custom Theme">
                    <p>You can easily create custom themes by registering them with the ThemeManager.</p>
                    <pre>
                        {`import { ThemeManager } from 'primereact/themeswitch';

const customTheme = {
    name: 'custom',
    label: 'Custom',
    variables: {
        '--primary-color': '#ff9800',
        '--background-color': '#fafafa',
        '--text-color': '#212121'
    }
};

ThemeManager.registerTheme(customTheme);`}
                    </pre>
                </Card>
            </div>
        </div>
    );
};

export default ThemeDemo;
