import React from "react";
import Analytics from "../pages/common/Analytics";
import Profile from "../pages/common/auth/Profile";
import Dashboard from "../pages/common/Dashboard";
import Reports from "../pages/common/Reports";
import Annual from "../pages/common/Reports/Annual";
import Monthly from "../pages/common/Reports/Mounthly";
import Settings from "../pages/common/settings";
import LayoutSchema from "../subsystems/LayoutSchema";
import { DashboardBinance } from "../pages/subSystems/Binance/DashboardBinance";
import { DashboardClinic } from "../pages/subSystems/Clinic/DashboardClinic";


// Asocia cada path con un componente
export const componentsMap = {
  //common
  '/dashboard': Dashboard,
  '/dashboard/analytics': Analytics,
  '/dashboard/reports': Reports,
  '/dashboard/reports/monthly': Monthly,
  '/dashboard/reports/annual': Annual,
  '/profile': Profile,
  '/settings': Settings,
  '/sistems': LayoutSchema,

  //binance
    '/binance': DashboardBinance,

    //clinic
    '/clinic':DashboardClinic
};
