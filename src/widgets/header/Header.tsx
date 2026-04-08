import BurgerButton from "@/shared/ui/burger-button"
import Logo from "@/shared/ui/logo"
import data from "./model/data.json"
import type { Link } from "@/shared/types"
import Button from "@/shared/ui/button"

const links = data as Link[]

const Header = () => {
    return (
        <header className="bg-light py-9">
            <div className="container flex justify-between items-center gap-x-12">
                <Logo />
                <BurgerButton className="hiddenMobile"/>
                <nav className="visibleMobile text-dark text-base ml-auto">
                    <ul className="flex gap-x-11 items-center">
                        {links.map((element, index) => (
                            <li key={index}>
                                <a href="/">{element.title}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <Button 
                    className="visibleMobile" 
                    isAccent
                >
                    Help Center
                </Button>
            </div>
        </header>
    )
}

export default Header