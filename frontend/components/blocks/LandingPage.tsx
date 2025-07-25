import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import type { LandingPageProps } from "@/types";

export function LandingSection({
    heading,
    mainText,
    contact,
    image,
    dev,
    blog,
    work,
    logo,
    author,
    publishedAt,
}: Readonly<LandingPageProps>){
    return(
        
        <section>
            <div className="flex flex-col items-center justify-center h-dvh">
                <div className= "h-3/10 w-full">
                Make basic component for header (Which will go here at the top that only contains the logo?) and different header for other pages which is a child of this one
                </div>
                <div className="bg-darkYellow w-full h-2/5 columns-2 gap-0">
                    <div className= " h-full ">
                        <div className ="font-alfa text-pretty ml-[11vw] mr-[8vw]">
                            <h1 className = "text-[8vmin] pt-[3vh] ">{heading}</h1>
                            <p className = " text-[1.4vmin] ">{mainText}</p>
                        </div>
                    </div>
                    <div className = "h-full relative">
                        <StrapiImage 
                        src={image.url}
                        alt={image.alternativeText || "No alternative text provided"}
                        className = "object-fill w-3/4 h-3/4 absolute inset-y-0 right-1/12 mt-[5vh]"
                        width={1920}
                        height={1080}
                    />
                    </div>
                </div>
                <div className= "relative h-3/10 w-full">
                    {
                        contact && (
                            <div className="absolute w-1/10 h-6/10 inset-x-[55vw] -top-[5vh]">
                                <Link href={contact.href}>
                                    <StrapiImage
                                        src={contact.image.url}
                                        alt={contact.image.alternativeText || "No alternative text provided"}
                                        className= "object-fill  w-full h-full"
                                        width={1080}
                                        height={1080}
                                    />
                                    <div className = "absolute font-alfa text-pretty text-[1.4vmin] bottom-[0.5vh] inset-x-0 text-center">
                                        {contact.text}
                                    </div>
                                </Link>
                           </div>
                        )
                    }
                
                </div>
            </div>
            
        </section>
    )
}