import {
 Car,
 MapPin,
 Navigation,
} from "lucide-react";

type Props = {
 name: string;
 vehicle: string;
 plate: string;
 location: string;
 status: string;
};

export default function DriverCard({
 name,
 vehicle,
 plate,
 location,
 status,
}: Props) {

 const statusColor = {
  Available:
   "bg-green-500/20 text-green-400",

  Busy:
   "bg-yellow-500/20 text-yellow-400",

  Offline:
   "bg-red-500/20 text-red-400",
 };

 return (
  <div
   className="
   rounded-3xl
   border
   border-zinc-800
   bg-zinc-950
   p-6
   hover:border-yellow-500/30
   transition-all
   "
  >
   <div className="flex justify-between">
    <div>
     <h3
      className="
      text-lg
      font-semibold
      "
     >
      {name}
     </h3>

     <p className="text-zinc-400">
      Driver
     </p>
    </div>

    <span
     className={`
      px-3
      py-1
      rounded-full
      text-xs
      ${statusColor[
        status as keyof typeof statusColor
      ]}
     `}
    >
     {status}
    </span>
   </div>

   <div className="mt-5 space-y-3">
    <div className="flex items-center gap-3">
      <Car size={18} />
      <span>{vehicle}</span>
    </div>

    <div className="flex items-center gap-3">
      <Navigation size={18} />
      <span>{plate}</span>
    </div>

    <div className="flex items-center gap-3">
      <MapPin size={18} />
      <span>{location}</span>
    </div>
   </div>

   <button
    className="
    mt-6
    w-full
    rounded-xl
    bg-yellow-500
    py-2
    text-black
    font-medium
    hover:bg-yellow-400
    transition
    "
   >
    View On Map
   </button>
  </div>
 );
}