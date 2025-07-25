import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import type { LandingPageProps } from "@/types";

export function LandingSection({
    heading,
    mainText,
    contact,
    image,
    logo,
    author,
    publishedAt,
}: Readonly<LandingPageProps>){
    return(
        
        <section>
            <div className="flex flex-col items-center justify-center h-dvh">
                <div></div>
                <div className="bg-darkYellow w-full h-2/5 columns-2 gap-0">
                    <div className= " h-full">
                        <h1 className = " font-alfa text-[8vmin] text-wrap ml-[9vw] pt-[3vh]">{heading}</h1>
                        <p className = "font-alfa text-pretty text-[1.5vmin] ml-[9vw] mr-[11vw]">{mainText}</p>
                    </div>
                    <div className = "h-full relative">
                        <StrapiImage 
                        src={image.url}
                        alt={image.alternativeText || "No alternative text provided"}
                        className = "object-scale-down w-3/4 h-full absolute inset-y-0 right-1/12 bg-red-500"
                        width={1920}
                        height={1080}
                    />
                    </div>
                    
                </div>
                <div></div>
            </div>
            
        </section>
    )
}