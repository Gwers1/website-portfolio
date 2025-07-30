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
                <div className = "h-3/10 w-full">  
                    <div className = "h-2/5 w-full ">
                        {/* Make this div a basic component for header (Which will go here at the top that only contains the logo?) and different header for other pages which is a child of this one */}
                    </div>
                    <div className = "w-full h-3/5 relative ">
                        {   
                            dev && (
                                <div className = "absolute w-1/10 right-6/8 bottom-0 md:w-1/20 md:right-3/10 ">
                                    <Link href= {dev.href}>
                                        <StrapiImage
                                        src={dev.image.url}
                                        alt={dev.image.alternativeText || "No alternative text provided"}
                                        className = "object-fill  w-full h-full"
                                        width = {574}
                                        height = {574}
                                        />
                                        <div className = "font-alfa text-pretty text-[1.6vmin] md:text-[1.4vmin] bottom-[0.5vh] inset-x-0 text-center">
                                            {dev.text}
                                        </div>
                                    </Link>
                                </div>
                            )
                        }
                        {
                            blog && (
                                <div className = "absolute w-1/10  right-45/100 bottom-0 md:w-1/20 md:right-1/6 ">
                                    <Link href= {blog.href}>
                                        <StrapiImage
                                        src={blog.image.url}
                                        alt={blog.image.alternativeText || "No alternative text provided"}
                                        className = "object-fill  w-full h-full"
                                        width = {401}
                                        height = {513}
                                        />
                                        <div className = "font-alfa text-pretty text-[1.6vmin] md:text-[1.4vmin] bottom-[0.5vh] inset-x-0 text-center">
                                            {blog.text}
                                        </div>
                                    </Link>
                                </div>
                            )
                        }
                        {
                            work && (
                                <div className = "absolute w-1/12 right-1/8 bottom-0 md:w-1/24 md:right-1/24 ">
                                    <Link href= {work.href}>
                                        <StrapiImage
                                        src={work.image.url}
                                        alt={work.image.alternativeText || "No alternative text provided"}
                                        className = "object-fill  w-full h-full"
                                        width = {504}
                                        height = {864}
                                        />
                                        <div className = "font-alfa text-pretty text-[1.6vmin] md:text-[1.4vmin] bottom-[0.5vh] inset-x-0 text-center">
                                            {work.text}
                                        </div>
                                    </Link>
                                </div>
                            )
                        }
                    </div>
                </div>
                <div className="bg-darkYellow w-full h-2/5 row-2 md:columns-2 gap-0">
                    <div className= "h-4/10 md:h-full">
                        <div className ="font-alfa text-pretty ml-[16vw] mr-[16vw] md:ml-[5vw] md:mr-[5vw] xl:ml-[11vw] xl:mr-[8vw] ">
                            <h1 className = "text-[4vmin] md:text-[8vmin] pt-[3vh] ">{heading}</h1>
                            <p className = "text-[1.6vmin] md:text-[1.4vmin] ">{mainText}</p>
                        </div>
                    </div>
                    <div className = "h-6/10 md:h-full relative">
                        <StrapiImage 
                        src={image.url}
                        alt={image.alternativeText || "No alternative text provided"}
                        className = "object-fill absolute inset-x-[15vw] w-3/4 h-3/4 mt-[4vh] md:inset-x-[10vw] md:inset-y-0 md:right-1/12 md:mt-[5vh]"
                        width={1920}
                        height={1080}
                    />
                    </div>
                </div>
                <div className= "relative h-3/10 w-full">
                    {
                        contact && (
                            <div className="absolute w-2/10 inset-x-[35vw] md:w-1/10 md:inset-x-[55vw] md:-top-[5vh] ">
                                <Link href={contact.href}>
                                    <StrapiImage
                                        src={contact.image.url}
                                        alt={contact.image.alternativeText || "No alternative text provided"}
                                        className= "object-fill  w-full h-full"
                                        width={1080}
                                        height={1080}
                                    />
                                    <div className = "absolute font-alfa text-pretty text-[1.6vmin] md:text-[1.4vmin] bottom-[0.5vh] inset-x-0 text-center">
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