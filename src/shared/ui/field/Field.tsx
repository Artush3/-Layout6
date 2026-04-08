interface Props {
    className: string,
    id: string,
    label: string,
    type?: string
}

const Field = (props: Props) => {
    const {
        className,
        id,
        label,
        type = "text"
    } = props

    return (
        <div className={className}>
            <label htmlFor={id} className="visually-hidden">
                {label}
            </label>
            <input
                placeholder={label}
                type={type}
                id={id}
                className="bg-light px-8 h-16 rounded-sm w-full"
            />
        </div>
    )
}

export default Field