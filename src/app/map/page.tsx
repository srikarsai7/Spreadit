"use client";

import { useState, useEffect } from "react";
import dynamic from 'next/dynamic';
import Navbar from "@/components/navbar";
import 'leaflet/dist/leaflet.css';

// Define your types
type Post = {
  id: string;
  title: string;
  imageUrl: string;
  caption?: string | null;
  location?: string | null;
  authorId: string;
};

// Define your marker interface
interface MarkerData {
  geocode: [number, number];
  popUp: string;
  imageUrl: string;
}

// Dynamically import Leaflet components with SSR disabled
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

export default function MapLeaflet() {
  const [position, setPosition] = useState<[number, number]>([35.2828, -120.6596]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [customIcon, setCustomIcon] = useState<any>(null);

  // Initialize Leaflet
  useEffect(() => {
    // Import Leaflet dynamically
    import('leaflet').then((L) => {
      // Fix for default icon paths
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: '/marker-icon-2x.png',
        iconUrl: '/marker-icon.png',
        shadowUrl: '/marker-shadow.png',
      });

      // Create custom icon
      const icon = new L.Icon({
        iconUrl: "/marker.png",
        iconSize: [25, 38],
      });
      
      setCustomIcon(icon);
      setMapReady(true);
    });
  }, []);

  // Fetch posts from your API
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/map');
        const data = await response.json();
        // Filter posts that have a location
        const postsWithLocation = data.filter((post: Post) => post.location);
        setPosts(postsWithLocation);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      }
    };

    fetchPosts();
  }, []);

  // Convert locations to coordinates
  useEffect(() => {
    const getCoordinates = async () => {
      if (posts.length === 0) return;

      setLoading(false);
      
      try {
        const newMarkers = await Promise.all(
          posts.map(async (post) => {
            if (!post.location) return null;
            
            try {
              const response = await fetch(`/api/geocode?location=${encodeURIComponent(post.location)}`);
              const data = await response.json();

              if (data.lat && data.lng) {
                return {
                  geocode: [data.lat, data.lng] as [number, number],
                  popUp: `${post.title}${post.caption ? ` - ${post.caption}` : ''}`,
                  imageUrl: post.imageUrl
                };
              }
            } catch (error) {
              console.error(`Error geocoding location: ${post.location}`, error);
            }
            return null;
          })
        );

        // Filter out any null values from failed geocoding
        const validMarkers = newMarkers.filter(
          (marker): marker is MarkerData => marker !== null
        );

        setMarkers(validMarkers);
        
        // Update map center to the first post if available
        if (validMarkers.length > 0) {
          setPosition(validMarkers[0].geocode);
        }
      } catch (error) {
        console.error("Error geocoding locations:", error);
      } finally {
        setLoading(false);
      }
    };

    getCoordinates();
  }, [posts]);

  if (!mapReady || (loading && markers.length === 0)) {
    return (
      <div>
        <Navbar />
        <div className="flex justify-center items-center h-screen">
          <p>Loading map data...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div style={{ height: "100vh", width: "100%" }}>
        {mapReady && (
          <MapContainer center={position} zoom={13} style={{ height: "100vh", width: "100%" }}>
            <TileLayer
              attribution='&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.jpg"
            />
            {markers.map((marker, index) => (
              <Marker position={marker.geocode} icon={customIcon} key={index}>
                <Popup>
                  <div className="max-w-xs">
                    <img src={marker.imageUrl} alt="Post image" className="w-full h-24 object-cover mb-2 rounded" />
                    <p>{marker.popUp}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>
    </div>
  );
}