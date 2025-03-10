"use client";

import { MapContainer, TileLayer } from "react-leaflet";
import { LatLngExpression } from "leaflet";
import { Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Navbar from "@/components/navbar";
import { Icon } from "leaflet";

const position: LatLngExpression = [35.2828, -120.6596];

export default function MapLeaflet() {
    const markers = [
        {
            geocode: [35.27, -120.6596] as [number, number],
            popUp: "San Luis Obispo 1",
        },
        {
            geocode: [35.26, -120.6596] as [number, number],
            popUp: "San Luis Obispo 2",
        },
        {
            geocode: [35.27, -120.7] as [number, number],
            popUp: "San Luis Obispo 3",
        }
    ]

    const customIcon =  new Icon({
        iconUrl: "/marker.png",
        iconSize: [25, 38],
    })
    return (
        <div>
            <Navbar />
            <MapContainer center={position} zoom={13} style={{ height: "100vh", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {markers.map((marker, index) => (
                    <Marker position={marker.geocode} icon={customIcon} key={index}>
                        <Popup>{marker.popUp}</Popup>
                    </Marker> 
                ))}
            </MapContainer>
        </div>
    );
}
