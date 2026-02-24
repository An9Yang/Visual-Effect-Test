/**
 * Landing Page Route - 主页
 * 
 * 订阅管家的营销落地页
 * 
 * 路由路径：/
 * 
 * 设计理念：
 * - Notion 风格的简洁专业设计
 * - 清晰的价值主张传达
 * - 流畅的用户引导流程
 */

import { LandingPage } from "@/client/views/landing";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return <LandingPage />;
}
