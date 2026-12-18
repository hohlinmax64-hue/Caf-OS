import type {ButtonProps} from "./Buttons.type.ts";

export default function Button({type, children, onClick, disabled, className, style}: ButtonProps) {
    return (
        <button type={type} onClick={onClick} disabled={disabled} className={className}
        style={style}>
            {children}
        </button>
    )
}