import * as React from "react"

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    Card,
    CardContent
} from "@/components/ui"

import IMAGE1 from './image/1.webp' 
import IMAGE2 from './image/2.png'
import IMAGE3 from './image/3.jpg'
import IMAGE4 from './image/4.webp'
import Image from "next/image"


 function Banner() {
    return (
        <Carousel
            opts={{
                align: "start",
            }}
            className="w-full"
        >
            <CarouselContent>
                {[IMAGE1 , IMAGE2 , IMAGE3 , IMAGE4].map((image, index) => (
                    <CarouselItem key={index}>
                        <div className="p-1">
                            <Card>
                                <CardContent className="relative aspect-square h-[400px] w-full flex items-center justify-center p-6">
                                   <Image src={image } alt="banner" fill className="object-cover"/>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    )
}
export default Banner