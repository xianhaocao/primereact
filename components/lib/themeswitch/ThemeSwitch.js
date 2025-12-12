import * as React from 'react';
import { PrimeReactContext } from '../api/PrimeReactContext.js';
import { useHandleStyle } from '../componentbase/ComponentBase.js';
import { useMergeProps } from '../hooks/Hooks.js';
import { Ripple } from '../ripple/Ripple.js';
import { ObjectUtils, classNames } from '../utils/utils.js';
import { ThemeSwitchBase } from './ThemeSwitchBase.js';
import { ThemeManager } from './ThemeManager.js';

export const ThemeSwitch = React.memo(
    React.forwardRef((inProps, ref) => {
        const mergeProps = useMergeProps();
        const context = React.useContext(PrimeReactContext);
        const props = ThemeSwitchBase.getProps(inProps, context);
        // Initialize state with props value or default theme (server-safe)
        const [value, setValue] = React.useState(() => {
            if (props.value !== undefined) {
                return props.value;
            }
            // Use light theme on server, client will update after hydration
            return 'light';
        });

        // Update state with stored theme after component mounts (client-side only)
        React.useEffect(() => {
            if (props.value === undefined) {
                setValue(ThemeManager.getStoredTheme());
            }
        }, [props.value]);

        const metaData = {
            props,
            ...props.__parentMetadata,
            context: {
                disabled: props.disabled
            }
        };

        const { ptm, cx, isUnstyled } = ThemeSwitchBase.setMetaData(metaData);

        useHandleStyle(ThemeSwitchBase.css.styles, isUnstyled, { name: 'themeswitch', styled: true });

        const elementRef = React.useRef(ref);

        React.useEffect(() => {
            ObjectUtils.combinedRefs(elementRef, ref);
        }, [elementRef, ref]);

        React.useEffect(() => {
            ThemeManager.init();
        }, []);

        React.useEffect(() => {
            if (props.value !== undefined) {
                setValue(props.value);
            }
        }, [props.value]);

        if (props.visible === false) {
            return null;
        }

        const handleChange = (newValue) => {
            if (!props.disabled) {
                const updatedValue = newValue;
                setValue(updatedValue);

                if (props.onChange) {
                    props.onChange(updatedValue);
                }

                ThemeManager.setTheme(updatedValue);
            }
        };

        const themes = props.themes || Object.values(ThemeManager.defaultThemes);

        return (
            <div ref={elementRef} className={cx('root')} {...ptm('root')}>
                {themes.map((theme) => (
                    <button
                        key={theme.name}
                        type="button"
                        className={classNames('p-themeswitch-option', {
                            'p-active': value === theme.name
                        })}
                        onClick={() => handleChange(theme.name)}
                        disabled={props.disabled}
                        {...ptm('option')}
                    >
                        <span className="p-themeswitch-option-label">{theme.label}</span>
                    </button>
                ))}
            </div>
        );
    })
);

ThemeSwitch.displayName = 'ThemeSwitch';
