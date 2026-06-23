import PageHeader from "@/components/ui/page-header";
import LiveMap from "@/components/dashboard/LiveMap";

export default function MapPage() {
 return (
  <>
   <PageHeader
    title="Live Operations Map"
    description="Drivers, employees and active services in real time."
   />

   <LiveMap />
  </>
 );
}