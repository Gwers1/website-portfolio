import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import type { InfoBlockProps } from "@/types";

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
                    <div className= "md:flex md:flex-row">
                        <div className = "pt-7 px-[3vw] md:basis-2/3 ">
                            <p className = "font-alfa text-pretty text-[10.5px] md:text-md 2xl:text-lg">{content}</p>
                        </div>
                        {
                            image && (
                                <div className = " w-1/2 ml-[25vw] md:mx-[5vw] md:basis-1/3 ">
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
                    <div className = "absolute inset-x-0 bottom-0 flex pl-[3vw] gap-4 items-center"> 
                        {   /*Github Symbol*/
                            <div className = "h-8">
                                <Link href= {icons[0].href}>
                                    <StrapiImage
                                    src = {icons[0].image.url}
                                    alt = {icons[0].image.alternativeText || "No alternative text provided"}
                                    className = "object-fill w-full h-full"
                                    width= {1000}
                                    height = {1000}
                                    />
                                </Link>
                            </div>
                        }
                        {   /*Email Symbol*/
                            <div className = "h-5">
                                
                                <Link href= {icons[1].href}>
                                    <StrapiImage
                                    src = {icons[1].image.url}
                                    alt = {icons[1].image.alternativeText || "No alternative text provided"}
                                    className = "object-fill w-full h-full"
                                    width= {1000}
                                    height = {1000}
                                    />
                                </Link>
                            </div>

                        }
                    </div>
                </div>
                <div className= "min-h-3/10 h-3/10 w-full">
                </div>
            </div>
            
        </section>
    )
  }