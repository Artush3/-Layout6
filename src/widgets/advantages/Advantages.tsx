import Advantage from "@/entities/advantage"
import data from "./model/data.json"

interface IAdvantage {
    title: string,
    description: string,
    imageName: string
}

const listWithAdvantages = data as IAdvantage[]

const Advantages = () => {
    return (
        <section aria-labelledby="advantages-title">
            <div className="container flex flex-col gap-y-9">
                <h2 id="advantages-title"><span>TERE</span> BENEFITS</h2>
                <ul className="flex flex-col gap-y-5 sm:gap-y-14">
                    {listWithAdvantages.map(({title, description, imageName}, index) => (
                        <li key={index}>
                            <Advantage 
                                order={index + 1}
                                title={title}
                                description={description}
                                imageName={imageName}
                                opposite={(index + 1) % 2 === 0}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Advantages