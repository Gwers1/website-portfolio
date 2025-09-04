import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import type { InfoBlockProps, clickableIconProps, ImageProps } from "@/types";

function ClickIcons({
    id,
    text,
    href,
    isExternal,
    image}: Readonly<clickableIconProps>){
        return(
            <div key = {id} className = " basis-[9vw] mr-[2vw] md:basis-[5vw] lg:basis-[3vw] 2xl:basis-[1.75vw]">
                <Link href= {href}>
                    <StrapiImage
                    src = {image.url}
                    alt = {image.alternativeText || "No alternative text provided"}
                    className = "object-fill w-full h-full"
                    width= {1000}
                    height = {1000}
                    />
                </Link>
            </div>
        )
}

function columns(image: ImageProps, content: String){
    <div className = "pt-7 px-[3vw] md:break-after-column md:pb-[5vw] md:px-[6vw] md:pt-12">
        <p className = "font-alfa text-pretty text-[10.5px] md:text-md 2xl:text-lg">{content}</p>
    </div>
    {
    image && (
        <div className = " w-1/2 ml-[25vw] md:ml-[10vw] md:mt-[8vh]">
            <StrapiImage
                src = {image.url}
                alt = {image.alternativeText || "No alternative text provided"}
                className= "object-fill w-full h-full"
                width= {1000}
                height = {1000}
                />
        </div>
        )
    }
}

export function InfoBlock({
    reversed,
    image,
    content,
    heading,
    icons
  }: Readonly<InfoBlockProps>) {
    return(
        <section>
            <div className="flex flex-col items-center justify-center h-dvh">
                <div className = "min-h-3/10 md:h-3/10 w-full"> 
                    
                </div>
                <div className="relative bg-darkYellow w-full">
                    <div className= "md:columns-2">
                        <div className = "pt-7 px-[3vw] md:break-after-column md:pb-[5vw] md:px-[6vw] md:pt-12">
                            <p className = "font-alfa text-pretty text-[10.5px] md:text-md 2xl:text-lg">{content}</p>
                        </div>
                        {
                            image && (
                                <div className = " w-1/2 ml-[25vw] md:ml-[10vw] md:mt-[8vh]">
                                    <StrapiImage
                                    src = {image.url}
                                    alt = {image.alternativeText || "No alternative text provided"}
                                    className= "object-fill w-full h-full"
                                    width= {1000}
                                    height = {1000}
                                    />
                                </div>
                            )
                        }
                    </div>
                    <div className = "absolute inset-x-0 bottom-0 flex pl-[3vw] md:pl-[5vw]">
                        {icons.map(ClickIcons)}
                    </div>
                </div>
                <div className= "min-h-3/10 h-3/10 w-full">
                </div>
            </div>
            
        </section>
    )
  }