import NextImage from "next/image";

import { ArtifactFrame, imageFormat } from "@/components/ui/artifact-frame";

type FigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export function Figure({ src, alt, width, height, caption }: FigureProps) {
  return (
    <ArtifactFrame label={alt} meta={imageFormat(src)} caption={caption}>
      <NextImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        // The article is 40rem wide; below that the page gutter and frame padding take ~3rem off the screen.
        sizes="(min-width: 44rem) 40rem, calc(100vw - 3rem)"
        className="my-0! h-auto w-full border border-border"
      />
    </ArtifactFrame>
  );
}
