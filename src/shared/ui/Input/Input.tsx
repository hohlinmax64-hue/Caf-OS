import type {InputType} from "./Input.type.ts";


export default function Input(
    {
        type,
        className,
        name,
        id,
        style,
        placeholder,
        onChange,
        onBlur,
        value,
        ref}: InputType)
{
    return (
        <input
            ref={ref}
            onBlur={onBlur}
            value={value}
            type={type}
            className={className}
            name={name}
            id={id}
            placeholder={placeholder}
            onChange={onChange}
            style={style}
        />
    )
}