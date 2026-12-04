import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import { Analytics } from "@vercel/analytics/next";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

// サイト全体のデフォルトOGP画像。外部Unsplash画像への依存をやめ、
// 自サイトの動的OG生成API（/api/og）でブランドロゴ入りの画像を都度生成する。
const OG_IMAGE = "https://beauty-tech-japan.vercel.app/api/og";

export const metadata: Metadata = {
  verification: {
    google: "uc1EpOPB8-ZZ_x-_mTNsSRgzG9qJlOSV7T7HbxcJ0UI",
  },
  title: {
    default: "Beauty Tech Japan — 海外美容・コスメ最新情報を日本語で",
    template: "%s | Beauty Tech Japan",
  },
  description: "Allure・Vogue Beauty・Byrdieなど海外人気美容メディアからスキンケア・メイク・ヘアケアの最新トレンドを日本語でお届け。韓国コスメ・プチプラ・成分解析など2日おきに自動更新。",
  metadataBase: new URL("https://beauty-tech-japan.vercel.app"),
  keywords: ["美容", "コスメ", "スキンケア", "メイク", "ヘアケア", "海外美容", "トレンド", "ビューティー"],
  authors: [{ name: "Beauty Tech Japan" }],
  creator: "Beauty Tech Japan",
  publisher: "Beauty Tech Japan",
  alternates: {
    canonical: "https://beauty-tech-japan.vercel.app",
    types: {
      "application/rss+xml": "https://beauty-tech-japan.vercel.app/feed.xml",
    },
  },
  manifest: "/manifest.webmanifest",
  // ブラウザ／iOSに明示的にファビコンとホーム画面アイコンを渡す（自動検出頼みにしない）
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: { url: "/icon.png", sizes: "512x512", type: "image/png" },
  },
  openGraph: {
    siteName: "Beauty Tech Japan",
    title: "Beauty Tech Japan — 海外美容・コスメ最新情報を日本語で",
    description: "Allure・Vogue Beauty・Byrdieなど海外の人気美容メディアから最新トレンドを日本語でお届け。",
    type: "website",
    locale: "ja_JP",
    url: "https://beauty-tech-japan.vercel.app",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Beauty Tech Japan — 海外美容・コスメ最新情報" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beauty Tech Japan — 海外美容・コスメ最新情報を日本語で",
    description: "Allure・Vogue Beauty・Byrdieなど海外の人気美容メディアから最新トレンドを日本語でお届け。",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

// モバイルのブラウザUI（アドレスバー等）の配色をブランドカラーに合わせる。
// ライト時はピンク、ダーク時はサイト背景（gray-950相当）に追従させる。
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ec4899" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
};

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

// JSON-LD: WebSite + NewsMediaOrganization 構造化データ
const beautyJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://beauty-tech-japan.vercel.app/#website",
    name: "Beauty Tech Japan",
    url: "https://beauty-tech-japan.vercel.app",
    description: "海外人気美容メディアからスキンケア・メイク・ヘアケアの最新トレンドを日本語でお届け",
    inLanguage: "ja",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://beauty-tech-japan.vercel.app/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://beauty-tech-japan.vercel.app/#organization",
    name: "Beauty Tech Japan",
    url: "https://beauty-tech-japan.vercel.app",
    logo: {
      "@type": "ImageObject",
      url: "https://beauty-tech-japan.vercel.app/icon.png",
      width: 512,
      height: 512,
    },
    description: "Allure・Vogue Beauty・Byrdieなど海外人気美容メディアの最新情報を日本語でお届けするメディア",
    sameAs: ["https://x.com/Ryokox70"],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full`} suppressHydrationWarning>
      <head>
        {/* 記事サムネイルは全て images.unsplash.com から素の<img>で読み込むため、
            事前にコネクションを確立してファーストビュー画像の表示を早める */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/* ホームのファーストビューで表示されるhero動画のposter画像をLCP対象として先読み */}
        <link rel="preload" as="image" href="/hero-poster.jpg" fetchPriority="high" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(beautyJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased transition-colors">
        {/* ─── Google AdSense ─────────────────────────────── */}
        {ADSENSE_ID && (
          <Script
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        )}

        {/* ─── Google Analytics 4 ─────────────────────────── */}
        {GA_ID && GA_ID !== "G-XXXXXXXXXX" && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        <Header />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
        <MobileStickyCTA />
        <BackToTop />
        <Analytics />
      <Script src="https://gc.zgo.at/count.js" data-goatcounter="https://beautytech.goatcounter.com/count" strategy="afterInteractive" />
</body>
    </html>
  );
}
