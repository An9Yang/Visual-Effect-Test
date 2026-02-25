/// <reference types="vite/client" />
import { Outlet, createRootRoute, Scripts } from "@tanstack/react-router";
import { Toaster } from "sonner";

import globalCss from "@/styles/global.css?url";
import { TrpcProvider } from "@/client/trpc/provider";

export const Route = createRootRoute({
  component: RootDocument,
});

function RootDocument() {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>订阅管家 — 每一笔订阅都值得被看见</title>
        <meta name="description" content="一个安静的地方，帮你看清每月悄悄流走的订阅支出，从容做出选择。" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href={globalCss} />
        <link rel="icon" href="favicon.png" />
      </head>
      <body>
        <TrpcProvider>
          <Outlet />
          <Toaster position="top-center" richColors />
        </TrpcProvider>
        <Scripts />
      </body>
    </html>
  );
}
