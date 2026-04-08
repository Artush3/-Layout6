import logo from "@/shared/assets/images/logo.svg"

const Logo = () => {
    return (
        <a href="/">
            <img 
                src={logo}
                alt=""
                width={130}
                height={37}
                loading="lazy" 
            />
        </a>
    )
}

export default Logo