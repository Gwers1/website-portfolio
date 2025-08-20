import type { Block } from "@/types";
import { LandingSection } from "./LandingPage";
import { InfoBlock } from "./InfoBlock";

function blockRenderer(block: Block, index: number){
    switch(block.__component) {
        case "blocks.landing-page":
            return <LandingSection {...block} key={index}/>
        case "blocks.info-block":
            return <InfoBlock {...block} key={index}/>
        default:
            return null;
    }
}

export function BlockRenderer({ blocks }: { blocks: Block[]}){
    return blocks.map((block, index) => blockRenderer(block, index));
}