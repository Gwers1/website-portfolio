export interface clickableIconProps{
    id: number;
    text: string;
    href: string;
    isExternal: boolean;
    image:ImageProps;
}

export interface ImageProps{
    id: number;
    documentId: string;
    url: string;
    alternativeText: string;
}

export interface logoProps{
    logoText: string;
    image: ImageProps;
}

type ComponentType = "blocks.landing-page" | "blocks.info-block";

interface Base<
    T extends ComponentType, //Basically means it can be any type as well as the component type
    D extends object = Record<string, unknown> // Basically means it can be any type as well as Record (which is body of html request?)
> {
    id: number;
    __component?: T;
    documentId?: string;
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string;
    data?: D;
}

export type Block = LandingPageProps | InfoBlockProps; 

export interface LandingPageProps extends Base<"blocks.landing-page">{
    heading: string;
    image: ImageProps;
    mainText: string;
    contact?: clickableIconProps;
    dev?: clickableIconProps;
    blog?: clickableIconProps;
    work?: clickableIconProps;
    logo?: logoProps;
    author?: string;
}

export interface InfoBlockProps extends Base<"blocks.landing-page">{
    reversed?: boolean;
    heading: string;
    content: string;
    image: ImageProps;
    icons: clickableIconProps[];
}