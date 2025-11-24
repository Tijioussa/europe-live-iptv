import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Map countries to languages
const countryToLanguage: Record<string, string> = {
  FR: "fr",
  BE: "fr",
  CH: "fr",
  CA: "fr",
  LU: "fr",
  MC: "fr",
  GB: "en",
  US: "en",
  AU: "en",
  NZ: "en",
  IE: "en",
  ES: "es",
  MX: "es",
  AR: "es",
  CO: "es",
  CL: "es",
  PE: "es",
  VE: "es",
  DE: "de",
  AT: "de",
  LI: "de",
  SA: "ar",
  AE: "ar",
  EG: "ar",
  MA: "ar",
  DZ: "ar",
  TN: "ar",
  IQ: "ar",
  JO: "ar",
  KW: "ar",
  LB: "ar",
  IT: "it",
  SM: "it",
  VA: "it",
  PT: "pt",
  BR: "pt",
  AO: "pt",
  MZ: "pt",
}

export async function GET(request: NextRequest) {
  // Get country from Vercel's geolocation headers
  const country = request.geo?.country || request.headers.get("x-vercel-ip-country") || "FR"

  // Map country to language
  const language = countryToLanguage[country] || "fr"

  return NextResponse.json({
    language,
    country,
  })
}
