import { InteractivePage } from "@/components/layout/InteractivePage";
import allPageData from "@/data/pageContent.json";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const validatedLang = lang === "id" ? "id" : "en";
  const data = validatedLang === "id" ? allPageData.id : allPageData.en;
  const seoTitle = data.meta.seoTitle || `${data.meta.name} | Android Mobile Developer`;
  const seoDescription = data.meta.seoDescription || data.hero.subtitle;

  return {
    title: {
      absolute: seoTitle,
    },
    description: seoDescription,
    alternates: {
      canonical: `/${validatedLang}`,
      languages: {
        "en": "/en",
        "id": "/id",
      },
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      locale: validatedLang === "id" ? "id_ID" : "en_US",
      url: `https://yorigum.xyz/${validatedLang}`,
    }
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const validatedLang = (lang === "id" ? "id" : "en") as "en" | "id";
  const data = validatedLang === "id" ? allPageData.id : allPageData.en;

  const jsonLd = {
    "@context": "https://schema.org",
    "@id": `https://yorigum.xyz/${validatedLang}/#person`,
    "@type": "Person",
    "name": data.meta.name,
    "url": data.meta.website,
    "email": data.meta.email,
    "jobTitle": "Android Mobile Developer",
    "worksFor": {
      "@type": "Organization",
      "name": "PT. Astra Graphia Information Technology (AGIT)"
    },
    "award": "Asian Technology Excellence Award (Astra Salesman App contributor)",
    "sameAs": [
      data.meta.linkedin,
      "https://github.com/yorigum",
      "https://medium.com/@yohanesrizky",
      "https://www.instagram.com/yohanesrizky/"
    ],
    "description": data.meta.seoDescription || data.hero.subtitle,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Jakarta",
      "addressCountry": "ID"
    },
    "knowsAbout": [
      "Android Development",
      "Kotlin",
      "Jetpack Compose",
      "Clean Architecture",
      "Google Maps SDK Integration",
      "Thermal Printer Protocols (ZPL, ESC/POS, CPCL)",
      "Fintech KYC Systems",
      "Mobile Architecture",
      "CI/CD Pipelines",
      "Gradle Build Optimization",
      "Firebase Crashlytics"
    ]
  };

  const profilePageLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@id": `https://yorigum.xyz/${validatedLang}/#person`
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageLd) }}
      />
      <InteractivePage initialLang={validatedLang} />
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "id" }];
}
