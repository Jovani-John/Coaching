import type { Metadata } from "next";

export const siteMetadata: Metadata = {
    title: "Jovani Fit - Online Coaching & Fitness Programs",
    description:
        "Transform your body and mind with expert coaching, personalized workouts, and meal plans. Join Yevhenii Fit and start your transformation today!",
    metadataBase: new URL("https://www.jovani.com"),
    openGraph: {
        title: "Jovani Fit - Online Coaching & Fitness Programs",
        description:
        "Transform your body and mind with expert coaching, personalized workouts, and meal plans. Join Yevhenii Fit and start your transformation today!",
        url: "https://www.jovani.com",
        siteName: "Jovani Fit - Online Coaching & Fitness Programs",
        locale: "en_US",
        type: "website",
        images: [
        {
            url: "https://www.jovani.com/og-image.pngQ",
            width: 1200,
            height: 630,
            alt: "jovani Fit - Online Coaching Cover",
        },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "jovani Fit - Online Coaching & Fitness Programs",
        description:
        "Transform your body and mind with expert coaching, personalized workouts, and meal plans. Join Yevhenii Fit and start your transformation today!",
        images: ["https://www.jovani.com/og-image.png"],
    },
    icons: {
        icon: "/favicon.ico",
        apple: "/apple-touch-icon.png",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
        },
    },
    facebook: {
    appId: '168299514573',
  },
}