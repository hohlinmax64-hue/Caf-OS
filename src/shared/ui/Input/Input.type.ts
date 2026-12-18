import * as React from "react";

export type InputType = {
    id?: string;
    value?: string;
    name?: string;
    type: React.HTMLInputTypeAttribute;
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
    ref?: React.Ref<HTMLInputElement>;
    placeholder?: string;
    className?: string;
    style?: React.CSSProperties;
    onChange?: (event: any) => void;
}

