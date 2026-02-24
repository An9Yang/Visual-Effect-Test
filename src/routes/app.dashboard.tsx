/**
 * Dashboard Route - 数据分析仪表盘
 * 
 * 订阅管家的深度数据分析页面
 * 
 * 路由路径：/app/dashboard
 */

import { DashboardPage } from "@/client/views/dashboard";
import { createFileRoute } from "@tanstack/react-router";

// Note: Type assertion needed for new routes until routeTree.gen.ts regenerates
export const Route = createFileRoute("/app/dashboard" as any)({
  component: Dashboard,
});

function Dashboard() {
  return <DashboardPage />;
}
