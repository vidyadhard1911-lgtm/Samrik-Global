import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteLayout } from "../components/layout/SiteLayout";
import { COMPANY } from "../constants/company";

function NotFoundComponent() {
  return (
    <SiteLayout>
      <div className="container-page py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">404</p>
        <h1 className="mt-3 text-4xl font-bold text-ink">Page not found</h1>
        <p className="mt-3 text-ink-muted">The page you're looking for doesn't exist or has been moved.</p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)] transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </SiteLayout>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <SiteLayout>
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold text-ink">Something went wrong</h1>
        <p className="mt-2 text-ink-muted">Please try again or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="h-10 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)]"
          >
            Try again
          </button>
          <a href="/" className="h-10 inline-flex items-center rounded-md border border-border bg-white px-5 text-sm font-semibold text-ink hover:bg-surface">
            Go home
          </a>
        </div>
      </div>
    </SiteLayout>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${COMPANY.name} | Global BPO & Outsourcing Services` },
      { name: "description", content: COMPANY.description },
      { name: "author", content: COMPANY.name },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#0A66C2" },
      { property: "og:site_name", content: COMPANY.name },
      { property: "og:type", content: "website" },
      { property: "og:title", content: `${COMPANY.name} | Global BPO Solutions` },
      { property: "og:description", content: COMPANY.description },
      { property: "og:url", content: "https://samrik.co.in" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@samriksolutions" },
      { name: "twitter:title", content: COMPANY.name },
      { name: "twitter:description", content: COMPANY.description },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: "https://samrik.co.in" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: COMPANY.name,
          url: "https://samrik.co.in",
          logo: "https://samrik.co.in/logo.png",
          description: COMPANY.description,
          telephone: COMPANY.phone,
          email: COMPANY.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            addressCountry: "IN",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: COMPANY.phone,
            contactType: "customer service",
            availableLanguage: ["English", "Hindi", "Telugu"],
            areaServed: "Worldwide",
          },
          sameAs: [
            COMPANY.social.linkedin,
            COMPANY.social.facebook,
            COMPANY.social.x,
            COMPANY.social.instagram,
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
