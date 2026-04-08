import clsx from "clsx"

interface Props {
    className?: string,
    children: React.ReactNode,
    isAccent?: boolean
}

const Button = (props: Props) => {
    const {
        className,
        children,
        isAccent
    } = props

    return (
        <button 
            type="button" 
            className={clsx(
                className, 
                "rounded-md px-7 py-3 text-light hover:scale-105 text-xl shrink-0", 
                isAccent ? "bg-accent" : "bg-dark")
            }
        >
            {children}
        </button>
    )
}

export default Button