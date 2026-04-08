import Button from "@/shared/ui/button"
import Field from "@/shared/ui/field"

const Form = () => {
    return (
        <section aria-labelledby="form-title">
            <div className="container">
                <form className="bg-accent rounded-xl p-5 flex flex-col gap-y-6 lg:flex-row lg:justify-between lg:p-14">
                    <p 
                        id="form-title"
                        className="text-light max-w-3xs"
                    >
                        Let’s go. Get a link to download the app.
                    </p>
                    <div className="flex flex-col gap-y-5 lg:flex-row lg:gap-x-2.5 lg:items-center">
                        <Field 
                            className="lg:w-md"
                            id="number-input" 
                            label="Enter mobile phone number" 
                            type="tel"
                        />
                        <Button>APPLY TO DRIVE</Button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Form