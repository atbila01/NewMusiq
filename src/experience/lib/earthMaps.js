import {
  geoArea,
  geoCentroid,
  geoEquirectangular,
  geoPath,
} from "d3-geo"
import { feature, mesh } from "topojson-client"
import admin1LinesData from "@experience/data/admin1-lines.json"
import worldData from "world-atlas/countries-50m.json"

const WIDTH = 4096
const HEIGHT = 2048

function createCanvas() {
  const canvas = document.createElement("canvas")
  canvas.width = WIDTH
  canvas.height = HEIGHT
  return canvas
}

function normalizeLocationName(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "")
}

export function pointOnGlobe([longitude, latitude]) {
  const radius = 1.012
  const phi = ((longitude + 180) * Math.PI) / 180
  const theta = ((90 - latitude) * Math.PI) / 180
  return [
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
  ]
}

export function createAdminBoundaryPositions() {
  const data =
    admin1LinesData
  const positions = []

  for (const boundary of data.features) {
    const lines =
      boundary.geometry.type === "LineString"
        ? [boundary.geometry.coordinates]
        : boundary.geometry.coordinates

    for (const line of lines) {
      for (let index = 0; index < line.length - 1; index += 1) {
        positions.push(...pointOnGlobe(line[index]))
        positions.push(...pointOnGlobe(line[index + 1]))
      }
    }
  }

  return positions
}

export function findCountryLocation(query) {
  const aliases = {
    america: "unitedstatesofamerica",
    britain: "unitedkingdom",
    england: "unitedkingdom",
    greatbritain: "unitedkingdom",
    uk: "unitedkingdom",
    us: "unitedstatesofamerica",
    usa: "unitedstatesofamerica",
    unitedstates: "unitedstatesofamerica",
  }
  const normalizedQuery = normalizeLocationName(query)
  const targetName = aliases[normalizedQuery] || normalizedQuery
  const topology = worldData
  const countries = feature(topology, topology.objects.countries)
  const country = countries.features.find((item) => {
    const properties = item.properties
    return normalizeLocationName(String(properties?.name || "")) === targetName
  })

  if (!country) return null

  const [longitude, latitude] = geoCentroid(country)
  const angularDiameter =
    2 * Math.sqrt(geoArea(country) / Math.PI) * (180 / Math.PI)
  const cameraDistance = Math.min(
    3.2,
    Math.max(1.38, 1.35 + angularDiameter / 25),
  )
  const properties = country.properties
  return {
    cameraDistance,
    label: String(properties?.name || query),
    latitude,
    longitude,
  }
}

const PALETTE = { ocean: "#0b0b52", teal: "#0a9fbc", yellow: "#efc522", orange: "#d95f33", red: "#cc3127", purple: "#521c52", cream: "#e8e2c8" }

function continentColor(country) {
  if (Number(country.id) === 643) return PALETTE.yellow
  const [lon, lat] = geoCentroid(country)
  if (lat < -58) return PALETTE.cream
  if (lon < -25) return lat > 13 ? PALETTE.teal : PALETTE.orange
  if (lon < 60 && lat >= 35) return PALETTE.yellow
  if (lon < 52 && lat < 35) return lon > 34 && lat > 12 ? PALETTE.purple : PALETTE.red
  if (lon > 110 && lat < -10) return PALETTE.orange
  return PALETTE.purple
}

export function createEarthMaps() {
  const color = createCanvas()
  const height = createCanvas()
  const colorContext = color.getContext("2d")
  const heightContext = height.getContext("2d")

  if (!colorContext || !heightContext) return { color, height }

  const topology = worldData
  const countriesObject = topology.objects.countries
  const countries = feature(topology, countriesObject)
  const countryBorders = mesh(
    topology,
    countriesObject,
    (countryA, countryB) => countryA !== countryB,
  )
  const coastlines = mesh(
    topology,
    countriesObject,
    (countryA, countryB) => countryA === countryB,
  )
  const projection = geoEquirectangular()
    .translate([WIDTH / 2, HEIGHT / 2])
    .scale(WIDTH / (2 * Math.PI))
    .precision(0.1)

  colorContext.fillStyle = PALETTE.ocean
  colorContext.fillRect(0, 0, WIDTH, HEIGHT)

  const colorPath = geoPath(projection, colorContext)
  for (const country of countries.features) {
    colorContext.beginPath()
    colorPath(country)
    colorContext.fillStyle = continentColor(country)
    colorContext.fill()
  }

  colorContext.beginPath()
  colorPath(countryBorders)
  colorContext.strokeStyle = "rgba(11, 11, 94, .28)"
  colorContext.lineWidth = 1.1
  colorContext.stroke()

  heightContext.fillStyle = "#181818"
  heightContext.fillRect(0, 0, WIDTH, HEIGHT)
  const heightPath = geoPath(projection, heightContext)
  heightContext.save()
  heightContext.shadowColor = "#ffffff"
  heightContext.shadowBlur = 6
  heightContext.beginPath()
  heightPath(countries)
  heightContext.fillStyle = "#c8c8c8"
  heightContext.fill()
  heightContext.restore()

  heightContext.beginPath()
  heightPath(coastlines)
  heightContext.strokeStyle = "#f4f4f4"
  heightContext.lineWidth = 2.5
  heightContext.stroke()

  return { color, height }
}
