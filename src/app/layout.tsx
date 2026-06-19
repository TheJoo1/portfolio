import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Youssef Elboraey | Junior Android Developer · Kotlin · Jetpack Compose",
    template: "%s | Youssef Elboraey"
  },
  description: "Portfolio of Youssef Hany Elboraey — a Junior Android & Software Engineer who builds production-grade, offline-first Android apps using Kotlin, Jetpack Compose, Clean Architecture, Room, and Firebase. DEPI Technical Team Lead.",
  keywords: [
    "Youssef Hany Elboraey", "Youssef Elboraey", "Junior Android Developer", "Kotlin",
    "Jetpack Compose", "Android Engineer", "Clean Architecture", "MVVM", "Room Database",
    "Retrofit", "Dagger Hilt", "Coil", "Firebase", "DEPI", "Mansoura University",
    "Egypt Android Developer", "Mobile Developer Egypt", "Android Studio", "SOLID Principles",
    "Software Engineer Egypt", "Gradle Version Catalogs", "Compose Multiplatform"
  ],
  authors: [{ name: "Youssef Hany Elboraey" }],
  creator: "Youssef Hany Elboraey",
  metadataBase: new URL("https://youssef-elboraey.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://youssef-elboraey.vercel.app",
    title: "Youssef Elboraey | I Build Android Apps That Scale",
    description: "Junior Android Developer & DEPI Technical Team Lead. Specializes in Kotlin, Jetpack Compose, Clean Architecture, Room, Retrofit, and Firebase. Mansoura University — Class of 2028.",
    siteName: "Youssef Elboraey Portfolio",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Youssef Hany Elboraey - Android Developer Portfolio",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Youssef Elboraey | Junior Android Developer",
    description: "Building production-grade Android apps with Kotlin, Jetpack Compose & Clean Architecture. DEPI Technical Team Lead.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured data for Google Search JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Youssef Hany Elboraey",
    "jobTitle": "Android Developer",
    "url": "https://youssef-elboraey.vercel.app",
    "sameAs": [
      "https://github.com/TheJoo1",
      "https://www.linkedin.com/in/youssef-elboraey-8ba687351/"
    ],
    "knowsAbout": [
      "Android Development", "Kotlin", "Java", "Jetpack Compose", "Compose Multiplatform",
      "Clean Architecture", "MVVM", "Repository Pattern", "SOLID Principles", "OOP",
      "Room Database", "kapt", "Retrofit", "OkHttp", "Coil", "REST APIs",
      "Dagger Hilt", "SQLite", "Kotlin Coroutines", "StateFlow", "Flow",
      "Firebase Auth", "Cloud Firestore", "Firebase Storage",
      "Gradle", "Version Catalogs", "Android Studio", "Git"
    ],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Mansoura University"
    },
    "worksFor": {
      "@type": "Organization",
      "name": "Harvest"
    },
    "description": "Results-driven Junior Android Developer specializing in Kotlin, Jetpack Compose, and Clean Architecture."
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-dots transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
