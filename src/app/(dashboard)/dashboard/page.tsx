import {
  BriefcaseBusiness,
  Users,
  Car,
  Bell,
} from "lucide-react";

import RevenueChart from "@/components/dashboard/revenue-chart";
import ActivityFeed from "@/components/dashboard/activity-feed";
import AlertsCenter from "@/components/dashboard/alerts-center";
import LiveMap from "@/components/dashboard/LiveMap";

import PageHeader from "@/components/ui/page-header";
import StatCard from "@/components/ui/stat-card";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Executive Overview"
        description="Real-time metrics and global fleet status."
      />

      {/* STATS */}
      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        "
      >
        <StatCard
          title="Active Jobs"
          value={128}
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Employees"
          value={54}
          icon={Users}
        />

        <StatCard
          title="Drivers"
          value={21}
          icon={Car}
        />

        <StatCard
          title="Alerts"
          value={7}
          icon={Bell}
        />
      </div>

      {/* CHART + ACTIVITY */}
      <div
        className="
        mt-8
        grid
        grid-cols-1
        xl:grid-cols-12
        gap-6
        "
      >
        <div className="xl:col-span-8">
          <RevenueChart />
        </div>

        <div className="xl:col-span-4">
          <ActivityFeed />
        </div>
      </div>

      {/* MAP + ALERTS */}
      <div
        className="
        mt-8
        grid
        grid-cols-1
        xl:grid-cols-12
        gap-6
        "
      >
        <div className="xl:col-span-8">
          <LiveMap />
        </div>

        <div className="xl:col-span-4">
          <AlertsCenter />
        </div>
      </div>
    </>
  );
}