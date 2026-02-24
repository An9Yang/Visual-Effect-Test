/**
 * App Route - 应用仪表盘
 * 
 * 订阅管家的主应用页面
 * 
 * 路由路径：/app
 */

import { HomePage } from "@/client/views/home";
import { createFileRoute } from "@tanstack/react-router";

// Note: Type assertion needed for new routes until routeTree.gen.ts regenerates
export const Route = createFileRoute("/app" as any)({
  component: App,
});

function App() {
  return <HomePage />;
}
