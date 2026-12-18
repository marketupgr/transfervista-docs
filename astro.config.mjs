// @ts-check

import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  site: "https://transfervista.com",
  base: "/docs",
  trailingSlash: "ignore",
  redirects: {
    "/en/getting-started/01-introduction": "/docs/en/start-here/01-introduction",
    "/en/getting-started/02-quick-start": "/docs/en/start-here/02-quick-start",
    "/en/getting-started/03-dashboard-overview": "/docs/en/start-here/03-dashboard-overview",
    "/en/settings/01-general": "/docs/en/start-here/05-business-settings",
    "/en/settings/02-bookings": "/docs/en/bookings/08-booking-settings",
    "/en/settings/03-forms-documents": "/docs/en/bookings/07-vouchers",
    "/en/settings/04-branding": "/docs/en/booking-form/04-branding",
    "/en/settings/05-permissions": "/docs/en/team/03-permissions",
    "/en/settings/06-integrations": "/docs/en/communications/03-integrations",
    "/en/catalog/01-vehicles": "/docs/en/services/01-vehicles",
    "/en/catalog/02-areas": "/docs/en/services/03-pricing-areas",
    "/en/catalog/03-price-lists": "/docs/en/services/05-price-lists",
    "/en/catalog/04-extras": "/docs/en/services/02-extras",
    "/en/availability/01-overview": "/docs/en/services/04-service-areas",
    "/en/availability/01-rules-scheduling": "/docs/en/services/07-availability-rules",
    "/en/availability/02-zones": "/docs/en/services/04-service-areas",
    "/en/tours/01-configuration": "/docs/en/booking-form/05-tours-configuration",
    "/en/tours/02-featured-tours": "/docs/en/booking-form/06-featured-tours",
    "/en/team/02-drivers": "/docs/en/team/02-operators",
    "/en/drivers/01-overview": "/docs/en/team/04-driver-app-overview",
    "/en/drivers/02-viewing-assignments": "/docs/en/team/05-driver-assignments",
    "/en/drivers/03-managing-bookings": "/docs/en/team/06-driver-managing-bookings",
    "/en/partners/01-overview": "/docs/en/team/07-partners-overview",
    "/en/partners/02-booking-partners": "/docs/en/team/08-booking-partners",
    "/en/partners/03-transfer-operators": "/docs/en/team/09-transfer-operator-partners",
    "/en/resources/01-mcp": "/docs/en/start-here/07-ai-assistants",
    "/en/advanced/01-mcp": "/docs/en/start-here/07-ai-assistants",
    "/en/communications/04-mcp": "/docs/en/start-here/07-ai-assistants",
    "/en/bookings/03-assigning-operators": "/docs/en/bookings/05-assigning-operators",
    "/en/bookings/04-payments": "/docs/en/bookings/06-payments",
    "/en/bookings/05-calendar": "/docs/en/bookings/03-calendar",
    "/en/bookings/06-status-workflow": "/docs/en/bookings/04-status-workflow",
  },
  integrations: [
    starlight({
      title: "TransferVista Documentation",
      defaultLocale: "en",
      locales: {
        en: {
          label: "English",
          lang: "en",
        },
        el: {
          label: "Ελληνικά",
          lang: "el",
        },
        es: {
          label: "Español",
          lang: "es",
        },
        fr: {
          label: "Français",
          lang: "fr",
        },
        it: {
          label: "Italiano",
          lang: "it",
        },
        de: {
          label: "Deutsch",
          lang: "de",
        },
      },
      sidebar: [
        {
          label: "Start Here",
          autogenerate: { directory: "start-here" },
        },
        {
          label: "Services, Pricing & Availability",
          autogenerate: { directory: "services" },
        },
        {
          label: "Bookings & Payments",
          autogenerate: { directory: "bookings" },
        },
        {
          label: "Booking Form & Tours",
          autogenerate: { directory: "booking-form" },
        },
        {
          label: "Team, Drivers & Partners",
          autogenerate: { directory: "team" },
        },
        {
          label: "Communications & Integrations",
          autogenerate: { directory: "communications" },
        },
        {
          label: "Reports & Invoices",
          autogenerate: { directory: "reports" },
        },
        {
          label: "JSON API",
          autogenerate: { directory: "api" },
        },
      ],
      social: [
        {
          icon: "document",
          label: "Website",
          href: "https://transfervista.com",
        },
      ],
    }),
  ],
});
