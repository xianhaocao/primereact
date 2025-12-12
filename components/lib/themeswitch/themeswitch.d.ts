import * as React from 'react';

export interface Theme {
    name: string;
    label: string;
    variables: Record<string, string>;
}

export interface ThemeSwitchProps {
    id?: string;
    value?: string;
    onChange?: (value: string) => void;
    themes?: Theme[];
    disabled?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

export declare const ThemeSwitch: React.ForwardRefExoticComponent<ThemeSwitchProps & React.RefAttributes<HTMLDivElement>>;

export declare class ThemeManager {
    static defaultThemes: Record<string, Theme>;
    static getTheme(themeName: string): Theme;
    static setTheme(themeName: string): Theme;
    static getStoredTheme(): string;
    static registerTheme(theme: Theme): void;
    static init(): void;
}
