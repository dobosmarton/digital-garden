// Server component: posts render to HTML at build time, so the compiled MDX code and
// the MDX runtime never reach the browser. Interactive pieces (the newsletter
// form) are client components rendered as islands inside the content.

import "server-only";

import * as jsxRuntime from "react/jsx-runtime";
import NextImage, { type ImageProps } from "next/image";
import { evaluate } from "@mdx-js/mdx";
import type { TweetProps } from "react-tweet";
import { Tweet } from "react-tweet";

import { mdxOptions } from "@/lib/mdx-options";
import { ArtifactFrame, imageFormat } from "@/components/ui/artifact-frame";

import { CodeFigure } from "./code-figure";
import { DotPlot } from "./dot-plot";
import { Figure } from "./figure";
import { FlowSteps } from "./flow-steps";
import { LoopSteps } from "./loop-steps";
import { NewsletterCTA } from "./newsletter-cta";
import { TableFrame } from "./table-frame";
import { TierDiagram } from "./tier-diagram";
import { TimeBars } from "./time-bars";
import { ToolTrace } from "./tool-trace";
import { YouTubeVideo } from "./youtube-video";

// Bare <Image> in posts: framed like the other artifacts, labelled with its alt text and format.
// Animated AVIFs need `unoptimized`: the image optimizer rejects them with a 400.
function FramedImage(props: ImageProps) {
  const label = typeof props.alt === "string" && props.alt ? props.alt : "Image";
  return (
    <ArtifactFrame label={label} meta={imageFormat(props.src)}>
      <NextImage {...props} />
    </ArtifactFrame>
  );
}

const components = {
  figure: CodeFigure,
  table: TableFrame,
  Image: FramedImage,
  Figure,
  DotPlot,
  TierDiagram,
  TimeBars,
  ToolTrace,
  FlowSteps,
  LoopSteps,
  NewsletterCTA,
  YouTubeVideo,
  Tweet: (props: TweetProps) => {
    return (
      <div className="not-prose [&>div]:mx-auto">
        <Tweet {...props} />
      </div>
    );
  },
};

interface MdxProps {
  source: string;
}

export async function Mdx({ source }: MdxProps) {
  const { default: Content } = await evaluate(source, { ...jsxRuntime, ...mdxOptions });
  return <Content components={components} />;
}
