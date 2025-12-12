import { ComponentBase } from '../componentbase/ComponentBase.js';
import { classNames } from '../utils/utils.js';

const classes = {
    root: ({ props, disabled }) =>
        classNames('p-themeswitch p-component', {
            'p-disabled': disabled
        }),
    toggle: 'p-themeswitch-toggle',
    label: 'p-themeswitch-label'
};

export const ThemeSwitchBase = ComponentBase.extend({
    defaultProps: {
        __TYPE: 'ThemeSwitch',
        __parentMetadata: null,
        className: null,
        disabled: false,
        value: null,
        onChange: null,
        themes: null,
        visible: true
    },
    css: {
        classes
    }
});
