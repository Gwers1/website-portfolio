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
export function Header({ data }: HeaderProps){
    const pathname = usePathname(); // usePathname() tells us what path we are currently on "/" should be homepage
    const isHomePage = pathname === "/";

    if(!data) return null;

    const {logoNavigation, homeLogo} = data;

    return(
        <header>
            <Link href= {homeLogo.href}>
                <StrapiImage
                src = {homeLogo.image.url}
                alt = {homeLogo.image.alternativeText || "No alternative text provided"}
                className = "object-fill w-full h-full"
                width= {1000}
                height = {1000}
                />
            </Link>
        </header>
    )
}
