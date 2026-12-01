import React from "react"
import { HeadingBar, HeadingPill, HeadingTitle, HEADING_TEXT } from "../../components/HomeHeading";
import {
  ContainerAnimated,
  ContainerScroll,
  ContainerStagger,
  ContainerSticky,
  GalleryCol,
  GalleryContainer,
} from "../../components/ui/animated-gallery"
import { IMAGES_1, IMAGES_2, IMAGES_3 } from "../../assets/stockImages"

export const CampusGallerySection: React.FC = () => {
  return (
    <div className="relative bg-white dark:bg-transparent transition-colors duration-300 overflow-x-clip">
      {/* Heading placed cleanly above the scroll container */}
      <ContainerStagger className="relative z-20 place-self-center px-6 pt-12 pb-4 text-center">
        <ContainerAnimated>
          <HeadingPill>Media Gallery</HeadingPill>
          <HeadingTitle text="Campus & Infrastructure" />
          <HeadingBar />
        </ContainerAnimated>

        <ContainerAnimated>
          <p className={`${HEADING_TEXT} max-w-xl mx-auto`}>
            A glimpse into the life, modern facilities, and learning environment at AIMS.
          </p>
        </ContainerAnimated>
      </ContainerStagger>

      <div
        className="pointer-events-none absolute inset-x-0 z-10 h-[70vh] overflow-hidden"
        style={{
          background:
            "linear-gradient(to right, rgba(31,51,81,0.08), rgba(98,116,138,0.08), rgba(31,51,81,0.05))",
          filter: "blur(84px)",
        }}
      />

      <ContainerScroll className="relative min-h-[250vh] overflow-x-clip">
        <ContainerSticky className="min-h-[100svh] h-auto flex flex-col justify-center pt-6 pb-4 overflow-x-clip overflow-y-visible">
          <GalleryContainer className="max-w-[1020px] w-full mx-auto px-3 sm:px-6">
            <GalleryCol yRange={["-10%", "2%"]} className="-mt-2">
              {IMAGES_1.map((imageUrl, index) => (
                <img
                  key={index}
                  className="block h-[calc((75svh-24px)/4)] lg:aspect-video lg:h-auto lg:max-h-[180px] xl:max-h-[195px] w-full rounded-md object-cover shadow"
                  src={imageUrl}
                  alt={`AIMS academic facility ${index + 1}`}
                  loading="eager"
                  decoding="async"
                />
              ))}
            </GalleryCol>
            <GalleryCol className="mt-[-50%]" yRange={["15%", "5%"]}>
              {IMAGES_2.map((imageUrl, index) => (
                <img
                  key={index}
                  className="block h-[calc((75svh-24px)/4)] lg:aspect-video lg:h-auto lg:max-h-[180px] xl:max-h-[195px] w-full rounded-md object-cover shadow"
                  src={imageUrl}
                  alt={`AIMS medical community ${index + 1}`}
                  loading="eager"
                  decoding="async"
                />
              ))}
            </GalleryCol>
            <GalleryCol yRange={["-10%", "2%"]} className="-mt-2">
              {IMAGES_3.map((imageUrl, index) => (
                <img
                  key={index}
                  className="block h-[calc((75svh-24px)/4)] lg:aspect-video lg:h-auto lg:max-h-[180px] xl:max-h-[195px] w-full rounded-md object-cover shadow"
                  src={imageUrl}
                  alt={`AIMS campus and research ${index + 1}`}
                  loading="eager"
                  decoding="async"
                />
              ))}
            </GalleryCol>
          </GalleryContainer>
        </ContainerSticky>
      </ContainerScroll>
    </div>
  )
}

export default CampusGallerySection
