import Button from "@/shared/ui/button"
import Logo from "@/shared/ui/logo"

const Footer = () => {
    return (
        <footer className="bg-light py-14">
            <div className="container">
                <div className="flex flex-col items-center gap-y-10 border-b border-grey-darker-alt pb-10 mb-10 md:flex-row md:justify-between">
                    <Logo />
                    <div className="flex flex-col gap-y-2 md:order-2 lg:flex-row lg:gap-x-10">
                        <Button>Google Play</Button>
                        <Button>App Store</Button>
                    </div>
                    <div className="text-center md:text-start font-normal">
                        <p className="text-dark">Be Our Friend</p>
                        <address className="text-base">3, Season Park, Jakarta</address>
                        <a href="mailto:tere@gmail.com" className="block text-base">tere@gmail.com</a>
                        <a href="tel:+79991234567" className="block text-base">021 - 1111 - 2222</a>
                    </div>
                </div>
                <div className="text-center text-base text-accent">
                    <p>All Rights Reserved tere by Codematics 2022</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer