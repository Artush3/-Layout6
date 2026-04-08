import clsx from "clsx"

interface Props {
    className?: string
}

const BurgerButton = (props: Props) => {
    const {
        className
    } = props

    return (
        <button 
            type="button" 
            className={clsx(
                "p-1.5", 
                className
            )}
        >
            <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.35938 15.8594H20.3906M1.35938 8.60938H20.3906M1.35938 1.35938H20.3906" stroke="black" strokeWidth="2.71875" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </button>
    )
}

export default BurgerButton