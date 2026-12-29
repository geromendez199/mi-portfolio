import "@fontsource-variable/inter";
import "./style.css";
import { profile } from "../data/portfolio";
const title = profile.name + " — " + profile.title;
const description = profile.bio.split(". ").slice(0, 2).join(". ") + ".";
const url =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);
export const metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  ...(url && { metadataBase: new URL(url), alternates: { canonical: url } }),
  openGraph: {
    title,
    description,
    url,
    type: "website",
    siteName: profile.name,
    locale: "es_AR",
    ...(url && {
      images: [
        { url: "/forma0.webp", width: 1200, height: 1200, alt: profile.name },
      ],
    }),
  },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.theme==="light")document.documentElement.classList.add("light")}catch{}',
          }}
        />
        {children}
      </body>
    </html>
  );
}
