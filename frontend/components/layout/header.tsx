"use client"; //https://react.dev/reference/rsc/use-client
import type { clickableIconProps } from "@/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { StrapiImage } from "../blocks/StrapiImage";

interface HeaderProps {
    data: {
        logoNavigation: clickableIconProps[];
        homeLogo: clickableIconProps;
    };
}

interface CurrentPageProps {
    page: string;
    logoNavigation: clickableIconProps[];
}

function ClickIcons({
    id,
    text,
    href,
    isExternal,
    image}:Readonly<clickableIconProps>){
    
        return(<div key = {id} className="pt-[1vh]">
            <Link href= {href}>
                <StrapiImage
                src = {image.url}
                alt = {image.alternativeText || "No alternative text provided"}
                className = "object-fill w-full h-full"
                width= {1000}
                height = {1000}
                />
                <p className = "font-alfa text-pretty text-[10.5px] md:text-md 2xl:text-lg text-center break-after-column">{text}</p>
            </Link>
        </div>)
}

function CurrentPage({page, logoNavigation} : Readonly<CurrentPageProps>) {
    if(page == '/'){
        return null;
    }
    else{
        return(
            <div>
                {logoNavigation.map(ClickIcons)}
            </div>
        )
    }

}


export function Header({ data }: HeaderProps){
    const pathname = usePathname();

    if(!data) return null;

    const {logoNavigation, homeLogo} = data;

    return(
        <header className = "fixed min-h-1/10 w-full  md:columns-2 columns-4 gap-[10vw] bg-red-500">
            <div className = "md:ml-[2vw] md:w-1/9 pt-[1vh]  md:break-after-column">
                <Link href= {homeLogo.href}>
                    <StrapiImage
                    src = {homeLogo.image.url}
                    alt = {homeLogo.image.alternativeText || "No alternative text provided"}
                    className = "object-fill w-full h-full"
                    width= {1000}
                    height = {1000}
                    />
                    <p className = "font-alfa text-[10.5px] md:text-md 2xl:text-lg text-center break-after-column">{homeLogo.text}</p>
                </Link>   
            </div>
            <div className = "md:ml-[20vw] md:w-1/3  md:columns-3 md:gap-[3vw]">
                <CurrentPage page = {pathname} logoNavigation = {logoNavigation}></CurrentPage>
            </div>
        </header>
    )
}
