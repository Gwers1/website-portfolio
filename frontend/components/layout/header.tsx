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
    
        return(<div key = {id}>
            <Link href= {href}>
                <StrapiImage
                src = {image.url}
                alt = {image.alternativeText || "No alternative text provided"}
                className = "object-fill w-full h-full"
                width= {1000}
                height = {1000}
                />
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
        <header className = "fixed min-h-1/10 w-full bg-red-500 ">
            <div className = "ml-[2vw] w-1/20 pt-3 bg-amber-700">
                <Link href= {homeLogo.href}>
                    <StrapiImage
                    src = {homeLogo.image.url}
                    alt = {homeLogo.image.alternativeText || "No alternative text provided"}
                    className = "object-fill w-full h-full"
                    width= {1000}
                    height = {1000}
                    />
                </Link>
                <div className = "">
                        <p className = "font-alfa text-pretty text-[1.6vmin] md:text-[1.4vmin] text-center">Nathan Lu</p>
                </div>
                <CurrentPage page = {pathname} logoNavigation = {logoNavigation}></CurrentPage>
            </div>
        </header>
    )
}
