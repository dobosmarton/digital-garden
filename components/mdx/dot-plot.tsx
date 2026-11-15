import * as React from "react";

import { cn } from "@/lib/utils";
import { ArtifactFrame } from "@/components/ui/artifact-frame";

// Horizontal dot plot for MDX posts: one row per category, one dot per value, optional line
// linking a row's dots (dumbbell). Several panels share the same rows and legend and stack
// vertically. Server component: plain HTML and CSS, positioned in percent of the plot width,
// so it ships no JavaScript and fits any screen without measuring it.

type SeriesColor = "primary" | "secondary" | "neutral";

const seriesFill: Record<SeriesColor, string> = {
  primary: "var(--chart-1)",
  secondary: "var(--chart-2)",
  neutral: "var(--chart-neutral)",
};

// "light" is the series color mixed toward the page background: the quieter of two related
// values (previous vs current, first vs second seed). "dark" is the plain series color.
type Shade = "light" | "dark";

const fillOf = (color: SeriesColor, shade: Shade = "dark") =>
  shade === "light"
    ? `color-mix(in oklab, ${seriesFill[color]} var(--chart-light-mix), hsl(var(--background)))`
    : seriesFill[color];

type Series = { key: string; label: string; color: SeriesColor; shade?: Shade };

type Point = {
  row: string;
  value: number;
  series: string;
  // The point's full description: its hover title and its screen-reader text.
  tip: string;
  label?: string;
  // Left-side labels move above the dot on phones, where they'd run into the row label.
  labelSide?: "left" | "right";
  // Overrides the series shade for this point.
  shade?: Shade;
};

type Panel = {
  title?: string;
  domain: [number, number];
  ticks: number[];
  scale?: "linear" | "log";
  unit?: string;
  // Written before each tick value, e.g. "$".
  prefix?: string;
  decimals?: number;
  axisLabel?: string;
  reference?: { value: number; label: string };
  connect?: boolean;
  points: Point[];
};

type DotPlotProps = {
  title: string;
  rows: string[];
  series: Series[];
  panels: Panel[];
  legendNote?: string;
  // Legend entries explaining what the light and dark shades mean, e.g. two seeds.
  shadeLegend?: { light: string; dark: string };
  caption?: string;
  // The row-label column on wide screens. Phones cap it at a share of the chart width.
  labelWidth?: number;
};

// Tick labels closer than this (in percent of the plot width) to the previous shown one are
// dropped, so they don't overlap: a wider gap on phones, where the plot is narrower.
const MIN_TICK_GAP = { desktop: 10, phone: 22 };

function formatTick(value: number, panel: Panel) {
  // Whole numbers get thousands separators: 4,225, not 4225.
  const text = panel.decimals === undefined ? value.toLocaleString("en-US") : value.toFixed(panel.decimals);
  const tick = `${panel.prefix ?? ""}${text}`;
  return panel.unit ? `${tick} ${panel.unit}` : tick;
}

// Where a value sits along the plot, in percent, clamped to the domain.
function positionOf(value: number, panel: Panel) {
  const [min, max] = panel.domain;
  const share =
    panel.scale === "log"
      ? (Math.log(value) - Math.log(min)) / (Math.log(max) - Math.log(min))
      : (value - min) / (max - min);
  return Math.min(100, Math.max(0, share * 100));
}

// Which ticks keep their label, on wide screens and on phones.
function visibleTicks(positions: number[], minGap: number) {
  let last = -Infinity;
  return positions.map((position) => {
    if (position - last < minGap) return false;
    last = position;
    return true;
  });
}

// A label centered on a position, kept inside the plot near either end.
function edgeAlign(position: number) {
  if (position < 15) return "translate-x-0";
  if (position > 85) return "-translate-x-full";
  return "-translate-x-1/2";
}

const at = (position: number) => ({ left: `${position}%` });

function PanelChart({ panel, rows, series }: { panel: Panel; rows: string[]; series: Series[] }) {
  const seriesOf = new Map(series.map((s) => [s.key, s]));
  const tickPositions = panel.ticks.map((tick) => positionOf(tick, panel));
  const showOnDesktop = visibleTicks(tickPositions, MIN_TICK_GAP.desktop);
  const showOnPhone = visibleTicks(tickPositions, MIN_TICK_GAP.phone);
  // Grid rows: the reference label (if any), one per data row, then the axis and its label.
  const firstDataRow = panel.reference ? 2 : 1;

  return (
    <div>
      {panel.title ? <p className="mt-0! mb-2! text-sm font-semibold text-foreground">{panel.title}</p> : null}
      <div className="grid grid-cols-[min(var(--label-w),36%)_minmax(0,1fr)] gap-x-3 pr-14">
        {/* Gridlines and the reference line, behind the dots, across every data row. */}
        <div aria-hidden className="relative col-start-2" style={{ gridRow: `${firstDataRow} / span ${rows.length}` }}>
          {tickPositions.map((position, i) => (
            <span
              key={panel.ticks[i]}
              className="absolute inset-y-0 w-px bg-[hsl(var(--border))]"
              style={at(position)}
            />
          ))}
          {panel.reference ? (
            <span
              className="absolute inset-y-0 w-px bg-muted-foreground"
              style={at(positionOf(panel.reference.value, panel))}
            />
          ) : null}
        </div>

        {panel.reference ? (
          <div className="relative col-start-2 row-start-1 h-5">
            <span
              className={cn(
                "absolute top-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums",
                edgeAlign(positionOf(panel.reference.value, panel))
              )}
              style={at(positionOf(panel.reference.value, panel))}
            >
              {panel.reference.label}
            </span>
          </div>
        ) : null}

        {rows.map((row, rowIndex) => {
          const points = panel.points
            .filter((p) => p.row === row)
            .sort((a, b) => a.value - b.value)
            .map((p) => {
              const s = seriesOf.get(p.series);
              return { ...p, fill: fillOf(s?.color ?? "neutral", p.shade ?? s?.shade), x: positionOf(p.value, panel) };
            });
          const gridRow = { gridRow: firstDataRow + rowIndex };

          return (
            <React.Fragment key={row}>
              <p
                className="col-start-1 my-0! flex min-h-10 items-center justify-end text-right text-[13px] leading-tight text-foreground max-sm:min-h-13"
                style={gridRow}
              >
                {row}
              </p>
              <div className="relative col-start-2 min-h-10 max-sm:min-h-13" style={gridRow}>
                {panel.connect && points.length > 1 ? (
                  <span
                    aria-hidden
                    className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-(--chart-link)"
                    style={{ left: `${points[0].x}%`, width: `${points[points.length - 1].x - points[0].x}%` }}
                  />
                ) : null}
                {points.map((point) => (
                  <React.Fragment key={`${point.series}-${point.value}-${point.tip}`}>
                    <span
                      role="img"
                      aria-label={point.tip}
                      title={point.tip}
                      className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_2px_hsl(var(--background))]"
                      style={{ ...at(point.x), background: point.fill }}
                    />
                    {point.label ? (
                      <span
                        aria-hidden
                        className={cn(
                          "absolute text-xs whitespace-nowrap text-muted-foreground tabular-nums",
                          point.labelSide === "left"
                            ? "top-1/2 right-[calc(100%_-_var(--x)_+_12px)] -translate-y-1/2 max-sm:top-auto max-sm:right-auto max-sm:bottom-[calc(50%_+_8px)] max-sm:left-(--x) max-sm:-translate-x-1/2 max-sm:translate-y-0"
                            : "top-1/2 left-[calc(var(--x)_+_12px)] -translate-y-1/2"
                        )}
                        style={{ "--x": `${point.x}%` } as React.CSSProperties}
                      >
                        {point.label}
                      </span>
                    ) : null}
                  </React.Fragment>
                ))}
              </div>
            </React.Fragment>
          );
        })}

        {/* The axis: tick labels under the gridlines, and the axis label under them. */}
        <div aria-hidden className="relative col-start-2 mt-1 h-5" style={{ gridRow: firstDataRow + rows.length }}>
          {panel.ticks.map((tick, i) =>
            showOnDesktop[i] || showOnPhone[i] ? (
              <span
                key={tick}
                className={cn(
                  "absolute top-0 -translate-x-1/2 text-xs whitespace-nowrap text-muted-foreground tabular-nums",
                  !showOnDesktop[i] && "sm:hidden",
                  !showOnPhone[i] && "max-sm:hidden"
                )}
                style={at(tickPositions[i])}
              >
                {formatTick(tick, panel)}
              </span>
            ) : null
          )}
        </div>
        {panel.axisLabel ? (
          <p
            className="col-start-2 mt-1! mb-0! text-center text-xs text-muted-foreground"
            style={{ gridRow: firstDataRow + rows.length + 1 }}
          >
            {panel.axisLabel}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function DotPlot({
  title,
  rows,
  series,
  panels,
  legendNote,
  shadeLegend,
  caption,
  labelWidth = 120,
}: DotPlotProps) {
  // With one series the shades are that series' color; with several they are only a key, in gray.
  const shadeColor: SeriesColor = series.length === 1 ? series[0].color : "neutral";
  const swatch = (background: string) => (
    <span aria-hidden className="inline-block size-2.5 rounded-full" style={{ background }} />
  );

  return (
    <ArtifactFrame label={title} meta={`${rows.length} rows`} caption={caption}>
      <figure
        className="not-prose font-sans"
        role="group"
        aria-label={title}
        style={{ "--label-w": `${labelWidth}px` } as React.CSSProperties}
      >
        {series.length > 1 || legendNote || shadeLegend ? (
          <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {series.length > 1
              ? series.map((s) => (
                  <span key={s.key} className="inline-flex items-center gap-1.5">
                    {swatch(fillOf(s.color, s.shade))}
                    {s.label}
                  </span>
                ))
              : null}
            {shadeLegend ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  {swatch(fillOf(shadeColor, "light"))}
                  {shadeLegend.light}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  {swatch(fillOf(shadeColor))}
                  {shadeLegend.dark}
                </span>
              </>
            ) : null}
            {legendNote ? <span>{legendNote}</span> : null}
          </div>
        ) : null}
        <div className="space-y-5">
          {panels.map((panel, i) => (
            <PanelChart key={panel.title ?? i} panel={panel} rows={rows} series={series} />
          ))}
        </div>
      </figure>
    </ArtifactFrame>
  );
}
