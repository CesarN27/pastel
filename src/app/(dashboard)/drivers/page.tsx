import PageHeader from "@/components/ui/page-header";
import DriverCard from "@/components/drivers/driver-card";

const drivers = [
 {
  name: "Carlos Medina",
  vehicle: "Nissan Versa",
  plate: "GTR-192-A",
  location: "Celaya Centro",
  status: "Available",
 },

 {
  name: "Luis Torres",
  vehicle: "Kia Rio",
  plate: "ABC-927-K",
  location: "Galerías Celaya",
  status: "Busy",
 },

 {
  name: "Miguel Flores",
  vehicle: "Mazda 3",
  plate: "MZT-882-P",
  location: "Alameda",
  status: "Available",
 },

 {
  name: "Roberto Ruiz",
  vehicle: "Chevrolet Aveo",
  plate: "KLP-110-Z",
  location: "Offline",
  status: "Offline",
 },
];

export default function DriversPage() {
 return (
  <>
   <PageHeader
    title="Drivers"
    description="Monitor drivers and fleet activity."
   />

   <div
    className="
    grid
    md:grid-cols-2
    xl:grid-cols-4
    gap-6
    "
   >
    {drivers.map((driver) => (
     <DriverCard
      key={driver.plate}
      {...driver}
     />
    ))}
   </div>
  </>
 );
}