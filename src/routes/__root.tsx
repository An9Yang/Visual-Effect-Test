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
        <title>订阅管家 - Subscription Manager</title>
        <meta name="description" content="清晰掌控你的软件订阅支出，避免意外扣费" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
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
