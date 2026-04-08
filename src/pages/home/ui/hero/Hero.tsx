import Button from "@/shared/ui/button"
import heroImage from "@/shared/assets/images/hero-image.svg"

const Hero = () => {
    return (
        <section aria-labelledby="hero-title">
            <div className="container flex flex-col items-center gap-y-7 lg:flex-row-reverse lg:justify-between">
                <img 
                    src={heroImage} 
                    alt=""
                    width={320}
                    height={330}
                    loading="lazy"
                    className="lg:w-137"
                />
                <div className="text-center flex flex-col gap-y-6 lg:text-start lg:max-w-xl">
                    <h1 id="hero-title">DOWNLOAD APP, SAVE MONEY, MAKE FRIENDS!</h1>
                    <div>
                        <p>Its simple and its free. Play your part in reducing Carbon Footprint and help Mother Nature to sustain its beauty. So what are you waiting for ? Lets ride together</p>
                    </div>
                    <div className="flex justify-center gap-x-4 lg:justify-start">
                        <Button>Google Play</Button>
                        <Button>App Store</Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero