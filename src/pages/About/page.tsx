
import { Helmet } from "react-helmet-async"; // Import Helmet for meta tags
import Layout from "../../components/layout/Layout";
import Breadcrumb from "../../components/layout/Breadcrumb";
import Hero from "../../components/AboutUs/HeroSection"
import AboutIntro from "../../components/AboutUs/AboutIntro"
import StatsSection from "../../components/AboutUs/StatsSection"
import VisionSection from "../../components/AboutUs/VisionSection"
import CoreValues from "../../components/AboutUs/CoreValues"
import WhyChooseUs from "../../components/AboutUs/WhyChooseUs"
import WhatWeDo from "../../components/AboutUs/WhatWeDo"
import CTASection from "../../components/AboutUs/CTASection"

export default function AboutUs() {
    return (
        <Layout>
            {/* SEO Meta Tags */}
            <Helmet>


                <title>PaisaCred - Best Home Loans & Personal Loans in India</title>
                <meta
                    name="description"
                    content="Get instant approval for home loans, personal loans, business loans, and credit cards. Compare best interest rates from top banks. EMI calculator available."
                />
                <meta
                    name="keywords"
                    content="home loan, personal loan, business loan, credit cards, loan against property, EMI calculator, best interest rates, loan approval, India"
                />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.PaisaCred.in/" />
                <meta property="og:title" content="PaisaCred - Best Home Loans & Personal Loans in India" />
                <meta property="og:description" content="Get instant approval for home loans, personal loans, business loans, and credit cards. Compare best interest rates from top banks." />
                <meta property="og:image" content="https://www.PaisaCred.in/images/og-image.jpg" />

                {/* Twitter */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://www.PaisaCred.in/" />
                <meta property="twitter:title" content="PaisaCred - Best Home Loans & Personal Loans in India" />
                <meta property="twitter:description" content="Get instant approval for home loans, personal loans, business loans, and credit cards. Compare best interest rates from top banks." />
                <meta property="twitter:image" content="https://www.PaisaCred.in/images/twitter-image.jpg" />

                {/* Canonical URL */}
                <link rel="canonical" href="https://www.PaisaCred.in/" />

                {/* Additional Meta Tags */}
                <meta name="robots" content="index, follow" />
                <meta name="author" content="PaisaCred" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="theme-color" content="#F97316" /> {/* Primary orange color */}

                {/* Structured Data / JSON-LD */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FinancialService",
                        "name": "PaisaCred",
                        "url": "https://www.PaisaCred.in/",
                        "logo": "https://www.PaisaCred.in/logo.png",
                        "description": "Digital platform for home loans, personal loans, business loans, and credit cards comparison in India",
                        "address": {
                            "@type": "PostalAddress",
                            "addressCountry": "India"
                        },
                        "contactPoint": {
                            "@type": "ContactPoint",
                            "contactType": "customer service",
                            "availableLanguage": ["English", "Hindi"]
                        },
                        "sameAs": [
                            "https://www.facebook.com/rupymoney",
                            "https://twitter.com/rupymoney",
                            "https://www.linkedin.com/company/rupymoney",
                            "https://www.instagram.com/rupymoney"
                        ]
                    })}
                </script>

                {/* Additional Schema for Loan Service */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        "serviceType": "Loan Services",
                        "provider": {
                            "@type": "Organization",
                            "name": "PaisaCred"
                        },
                        "description": "Home loans, personal loans, business loans, loan against property, credit cards, and financial comparison services",
                        "areaServed": "India"
                    })}
                </script>
            </Helmet>

            <Breadcrumb items={[{ label: "About Us" }]} />
            <Hero />
            <AboutIntro />
            <StatsSection />
            <VisionSection />
            <CoreValues />
            <WhatWeDo />







        </Layout>
    );
}