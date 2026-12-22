/**
 * CSS color-mix() for build tools: images need finished colours, while pages
 * leave the mixing to the browser. Colours are `#rrggbb`; the percentage is
 * the share of the first colour, as in CSS.
 */

type Triple = [number, number, number]

function parse(colour: string): Triple {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(colour)
  if (!match) throw new Error(`expected #rrggbb, got ${colour}`)
  return [1, 2, 3].map((index) =>
    Number.parseInt(match[index] ?? '', 16),
  ) as Triple
}

function format(channels: Triple): string {
  return `#${channels
    .map((channel) =>
      Math.round(Math.min(255, Math.max(0, channel)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`
}

function blend(first: Triple, second: Triple, percent: number): Triple {
  const share = Math.min(100, Math.max(0, percent)) / 100
  return first.map(
    (value, index) => value * share + (second[index] ?? 0) * (1 - share),
  ) as Triple
}

/** `color-mix(in srgb, first percent%, second)` */
export function mixSrgb(
  first: string,
  second: string,
  percent: number,
): string {
  return format(blend(parse(first), parse(second), percent))
}

function toLinear(channel: number): number {
  const value = channel / 255
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

function fromLinear(value: number): number {
  return (
    255 *
    (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055)
  )
}

/** Matrices from https://bottosson.github.io/posts/oklab/ */
function toOklab(colour: string): Triple {
  const [red, green, blue] = parse(colour).map(toLinear) as Triple
  const long = Math.cbrt(
    0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue,
  )
  const medium = Math.cbrt(
    0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue,
  )
  const short = Math.cbrt(
    0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue,
  )
  return [
    0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short,
    1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short,
    0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short,
  ]
}

function fromOklab([lightness, greenRed, blueYellow]: Triple): string {
  const long =
    (lightness + 0.3963377774 * greenRed + 0.2158037573 * blueYellow) ** 3
  const medium =
    (lightness - 0.1055613458 * greenRed - 0.0638541728 * blueYellow) ** 3
  const short =
    (lightness - 0.0894841775 * greenRed - 1.291485548 * blueYellow) ** 3
  return format([
    fromLinear(
      4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    ),
    fromLinear(
      -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    ),
    fromLinear(
      -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
    ),
  ])
}

/** `color-mix(in oklab, first percent%, second)` */
export function mixOklab(
  first: string,
  second: string,
  percent: number,
): string {
  return fromOklab(blend(toOklab(first), toOklab(second), percent))
}
