"use client";

import {
 MapContainer,
 TileLayer,
 Marker,
 Popup,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

const driverIcon = new L.DivIcon({
 html: `
 <div style="
 background:#22c55e;
 width:18px;
 height:18px;
 border-radius:999px;
 border:3px solid white;
 ">
 </div>
 `,
 className: "",
});

const employeeIcon = new L.DivIcon({
 html: `
 <div style="
 background:#a855f7;
 width:18px;
 height:18px;
 border-radius:999px;
 border:3px solid white;
 ">
 </div>
 `,
 className: "",
});

const serviceIcon = new L.DivIcon({
 html: `
 <div style="
 background:#eab308;
 width:18px;
 height:18px;
 border-radius:999px;
 border:3px solid white;
 ">
 </div>
 `,
 className: "",
});

const drivers = [
 {
  id: 1,
  name: "Carlos Medina",
  position: [20.5235, -100.8157],
 },

 {
  id: 2,
  name: "Luis Torres",
  position: [20.5150, -100.8000],
 },
];

const employees = [
 {
  id: 1,
  name: "Andrea Torres",
  position: [20.5290, -100.8100],
 },

 {
  id: 2,
  name: "Valeria Gómez",
  position: [20.5190, -100.8230],
 },
];

const services = [
 {
  id: "S-1052",
  position: [20.5220, -100.8060],
 },

 {
  id: "S-1053",
  position: [20.5310, -100.8180],
 },
];

export default function LiveMap() {
 return (
  <div
   className="
   h-[550px]
   rounded-3xl
   overflow-hidden
   border
   border-zinc-800
   "
  >
   <MapContainer
    center={[20.5235, -100.8157]}
    zoom={13}
    style={{
     width: "100%",
     height: "100%",
    }}
   >
    <TileLayer
     url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />

    {drivers.map((driver) => (
     <Marker
      key={driver.id}
      position={driver.position as [number, number]}
      icon={driverIcon}
     >
      <Popup>
       🚗 Driver
       <br />
       {driver.name}
      </Popup>
     </Marker>
    ))}

    {employees.map((employee) => (
     <Marker
      key={employee.id}
      position={employee.position as [number, number]}
      icon={employeeIcon}
     >
      <Popup>
       👩 Employee
       <br />
       {employee.name}
      </Popup>
     </Marker>
    ))}

    {services.map((service) => (
     <Marker
      key={service.id}
      position={service.position as [number, number]}
      icon={serviceIcon}
     >
      <Popup>
       🟡 Active Service
       <br />
       {service.id}
      </Popup>
     </Marker>
    ))}
   </MapContainer>
  </div>
 );
}