import { NextResponse } from 'next/server';

// Simple in-memory cache for geocoded locations
const geocodeCache: Record<string, { lat: number, lng: number }> = {};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get('location');
  
  if (!location) {
    return NextResponse.json({ error: "Location parameter is required" }, { status: 400 });
  }

  // Check cache first
  if (geocodeCache[location]) {
    return NextResponse.json(geocodeCache[location]);
  }

  try {
    // Replace with your actual API key from environment variables
    const MAPBOX_API_KEY = process.env.MAPBOX_API_KEY;
    const geocodeUrl = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
      location
    )}.json?access_token=${MAPBOX_API_KEY}`;

    const response = await fetch(geocodeUrl);
    const data = await response.json();

    if (data.features && data.features.length > 0) {
      const [lng, lat] = data.features[0].center;
      const result = { lat, lng };
      
      // Cache the result
      geocodeCache[location] = result;
      
      return NextResponse.json(result);
    } else {
      return NextResponse.json({ error: "Location not found" }, { status: 404 });
    }
  } catch (error) {
    console.error("Geocoding error:", error);
    return NextResponse.json({ error: "Failed to geocode location" }, { status: 500 });
  }
}