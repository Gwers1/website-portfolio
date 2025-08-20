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
                <div className = "h-3/10 w-full">  
                </div>
                <div className="bg-darkYellow w-full h-2/5">
                </div>
                <div className= "h-3/10 w-full">
                </div>
            </div>
            
        </section>
    )
  }