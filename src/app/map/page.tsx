"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/navbar";
import Link from "next/link";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

type Post = {
  id: string;
  title: string;
  imageUrl: string;
  caption?: string | null;
  location?: string | null;
  authorId: string;
};

interface MarkerData {
  geocode: [number, number];
  post: Post;
}

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
});

const MarkerClusterGroup = dynamic(
  () => import("react-leaflet-markercluster").then((mod) => mod.default),
  { ssr: false }
);

const PostGridPopup = ({ post }: { post: Post }) => {
  return (
    <div className="overflow-hidden rounded-lg shadow-2xl bg-gray-1800 border border-gray-1800">
      <div className="relative">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3">
          <h3 className="text-white font-semibold text-lg truncate">
            {post.title}
          </h3>
          {post.location && (
            <p className="text-gray-300 text-sm opacity-90 truncate flex items-center gap-1">
              <img src="/marker.png" alt="marker" width={12.5} height={19} />
              {post.location}
            </p>
          )}
        </div>
      </div>

      <div className="p-4 bg-gray-800">
        {post.caption && (
          <p className="text-gray-300 text-sm mb-3 line-clamp-2">
            {post.caption}
          </p>
        )}

        <div className="flex justify-between items-center pt-2 border-t border-gray-700">
          <Link
            href={`/posts/${post.id}`}
            className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-md text-sm font-medium transition-colors duration-200"
          >
            View Post
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function MapLeaflet() {
  const [position, setPosition] = useState<[number, number]>([
    35.2828, -120.6596,
  ]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [customIcon, setCustomIcon] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("leaflet").then((L) => {
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: "/marker-icon-2x.png",
          iconUrl: "/marker-icon.png",
          shadowUrl: "/marker-shadow.png",
        });

        const icon = new L.Icon({
          iconUrl: "/marker.png",
          iconSize: [25, 38],
        });

        setCustomIcon(icon);
        setMapReady(true);

        const style = document.createElement("style");
        style.textContent = `
          .leaflet-popup-content-wrapper {
            background: #1f2937;
            color: #e5e7eb;
            border-radius: 0.5rem;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
          .leaflet-popup-tip {
            background: #1f2937;
          }
        `;
        document.head.appendChild(style);
      });
    }
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/map");
        const data = await response.json();
        const postsWithLocation = data.filter((post: Post) => post.location);
        setPosts(postsWithLocation);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    const getCoordinates = async () => {
      if (posts.length === 0) return;

      setLoading(true);

      try {
        const newMarkers = await Promise.all(
          posts.map(async (post) => {
            if (!post.location) return null;

            try {
              const response = await fetch(
                `/api/geocode?location=${encodeURIComponent(post.location)}`
              );
              const data = await response.json();

              if (data.lat && data.lng) {
                return {
                  geocode: [data.lat, data.lng] as [number, number],
                  post: post,
                };
              }
            } catch (error) {
              console.error(
                `Error geocoding location: ${post.location}`,
                error
              );
            }
            return null;
          })
        );

        const validMarkers = newMarkers.filter(
          (marker): marker is MarkerData => marker !== null
        );

        setMarkers(validMarkers);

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

  const createClusterCustomIcon = (cluster: any) => {
    const count = cluster.getChildCount();
    const size = count < 10 ? 30 : count < 100 ? 40 : 50;
    const color = count < 10 ? "#FF6347" : count < 100 ? "#32CD32" : "#FF4500";

    return L.divIcon({
      html: `<div style="background-color: ${color}; width: ${size}px; height: ${size}px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px;">${count}</div>`,
      className: "custom-cluster-icon",
      iconSize: L.point(size, size, true),
    });
  };

  if (!mapReady || loading) {
    if (markers.length === 0) {
      return (
        <div>
          <Navbar />
          <div className="flex justify-center items-center h-screen">
            <div className="bg-gray-1800 text-gray-300 p-4 rounded-lg shadow-lg">
              <p>No posts with location data found.</p>
            </div>
          </div>
        </div>
      );
    }
    else {
    return (
      <div>
        <Navbar />
        <div className="flex justify-center items-center h-screen">
          <div className="bg-gray-1800 text-gray-300 p-4 rounded-lg shadow-lg">
            <p>Loading map data...</p>
          </div>
        </div>
      </div>
    );
  }
  }

  return (
    <div>
      <Navbar />
      <div className="h-screen w-full">
        {mapReady && (
          <MapContainer center={position} zoom={13} className="h-screen w-full">
            <TileLayer
              attribution='&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.jpg"
            />
            {MarkerClusterGroup && (
              <MarkerClusterGroup iconCreateFunction={createClusterCustomIcon}>
                {markers.map((marker, index) => (
                  <Marker
                    position={marker.geocode}
                    icon={customIcon}
                    key={index}
                  >
                    <Popup maxWidth={500} minWidth={200}>
                      <PostGridPopup post={marker.post} />
                    </Popup>
                  </Marker>
                ))}
              </MarkerClusterGroup>
            )}
          </MapContainer>
        )}
      </div>
    </div>
  );
}
