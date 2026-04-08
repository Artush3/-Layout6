import clsx from "clsx"

interface Props {
    order: number,
    title: string,
    description: string,
    imageName: string,
    opposite?: boolean
}

const Advantage = (props: Props) => {
    const {
        order,
        title,
        description,
        imageName,
        opposite
    } = props

    const number = order >= 10 ? order : `0${order}`

    return (
        <article className={clsx("bg-light p-7 rounded-sm flex flex-col gap-y-7 items-center sm:flex-row sm:justify-between sm:max-w-5xl sm:rounded-lg", opposite ? "sm:ml-auto" : "")}>
            <div>
                <div className="flex gap-7">
                    <p className="text-6xl text-accent sm:text-7xl">{number}.</p>
                    <h3 className="max-w-60">{title}</h3>
                </div>
                <p className="mt-2 max-w-130">{description}</p>
            </div>
            <img 
                src={`src/shared/assets/images/${imageName}.svg`} 
                alt=""
                width={225}
                height={225}
                loading="lazy"
                className="sm:w-3xs"
            />
        </article>
    )
}

export default Advantage