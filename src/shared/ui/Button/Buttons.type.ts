import * as React from "react";


export type ButtonProps = {
    type: "button" | 'submit' | 'reset';
    className?: string;
    style?: React.CSSProperties;
    children: React.ReactNode;
    disabled: boolean;
    onClick?: () => void;
}

