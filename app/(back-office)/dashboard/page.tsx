import CustomDataTable from "@/components/backoffice/CustomDataTable";
import DashboardCharts from "@/components/backoffice/DashboardCharts";
import FarmerDashboard from "@/components/backoffice/FarmerDashboard";
import Heading from "@/components/backoffice/Heading";
import LargeCards from "@/components/backoffice/LargeCards";
import SmallCards from "@/components/backoffice/SmallCards";
import UserDashboard from "@/components/backoffice/UserDashboard";

import React from "react";

export default async function page() {

  return (
    <div>
      <Heading title="Dashboard Overview" />
      {/* Large Cards */}
      <LargeCards  />
      {/* Small cards */}
      <SmallCards  />
      {/* Charts */}
      <DashboardCharts  />
      {/* Recent Orders Table */}
       <CustomDataTable /> 
    </div>
  );
}
