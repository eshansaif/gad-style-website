import type React from "react";
import type { Metadata } from "next";
import { ClientProviders } from "@/components/providers/ClientProviders";
import authSession from "@/utils/authSession";
import { Header } from "@/components/Header";
import ProductDetailsFooter from "@/components/ProductDetailsFooter";

// Mock function to fetch product data - replace with your actual API call
async function getProduct(id: string) {
  // This would be your actual API call
  return {
    brand_id: 1681,
    id: 70498,
    name: "Realme Buds Air 7 TWS Earbuds",
    category_name: "EarBuds",
    retails_price: 4650,
    image_path:
      "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
    current_stock: 99,
    status: "In stock",
    brands: {
      name: "Realme",
      description:
        "Realme is a technology brand that specializes in providing high-quality smartphones and AIoT products.",
    },
    description:
      "Experience premium audio with the Realme Buds Air 7 TWS Earbuds. Featuring advanced Active Noise Cancellation, superior sound quality, and all-day battery life, these earbuds are perfect for music lovers and professionals alike.",
    features: [
      "50dB Active Noise Cancellation",
      "30-hour total battery life",
      "Fast charging: 10 min = 3 hours",
      "IPX5 water resistance",
      "Bluetooth 5.3 connectivity",
    ],
    images: [
      "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
      "/placeholder.svg?height=600&width=600",
    ],
    rating: 4.5,
    reviewCount: 1247,
    originalPrice: 5999,
    discount: 22,
  };
}

type Props = {
  params: { id: string };
  children: React.ReactNode;
};

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const product = await getProduct(params.id);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://yourstore.com";
  const productUrl = `${baseUrl}/products/${params.id}`;
  const priceFormatted = `$${(product.retails_price / 100).toFixed(2)}`;
  const originalPriceFormatted = product.originalPrice
    ? `$${(product.originalPrice / 100).toFixed(2)}`
    : null;

  // Generate rich description with key features
  const richDescription = `${
    product.description
  } Key features: ${product.features.slice(0, 3).join(", ")}. ${
    product.current_stock > 0 ? "In stock" : "Out of stock"
  }. ${product.rating}/5 stars from ${product.reviewCount} reviews.`;

  return {
    title: `${product.name} - ${product.brands.name} | Best Price ${priceFormatted}`,
    description: richDescription,
    keywords: [
      product.name,
      product.brands.name,
      product.category_name,
      "buy online",
      "best price",
      "free shipping",
      ...product.features.slice(0, 5),
    ].join(", "),

    // Open Graph
    openGraph: {
      title: `${product.name} - ${product.brands.name}`,
      description: richDescription,
      url: productUrl,
      siteName: "Your Store Name",
      images: [
        {
          url: product.image_path,
          width: 800,
          height: 800,
          alt: `${product.name} - ${product.brands.name}`,
        },
        ...product.images.slice(1, 4).map((img: string, index: number) => ({
          url: img.startsWith("http") ? img : `${baseUrl}${img}`,
          width: 600,
          height: 600,
          alt: `${product.name} view ${index + 2}`,
        })),
      ],
      locale: "en_US",
      type: "website",
    },

    // Twitter Card
    twitter: {
      card: "summary_large_image",
      title: `${product.name} - ${priceFormatted}`,
      description: product.description,
      images: [product.image_path],
      creator: "@yourstore",
      site: "@yourstore",
    },

    // Additional metadata
    alternates: {
      canonical: productUrl,
    },

    robots: {
      index: product.current_stock > 0,
      follow: true,
      googleBot: {
        index: product.current_stock > 0,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Product-specific metadata
    other: {
      "product:price:amount": (product.retails_price / 100).toString(),
      "product:price:currency": "USD",
      "product:availability":
        product.current_stock > 0 ? "in stock" : "out of stock",
      "product:condition": "new",
      "product:retailer_item_id": product.id.toString(),
      "product:brand": product.brands.name,
      "product:category": product.category_name,
      "product:rating": product.rating.toString(),
      "product:rating_count": product.reviewCount.toString(),
    },
  };
}


const getTopbarData = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/topbars/${process.env.NEXT_PUBLIC_USER_ID}`,
    { next: { revalidate: 300 } }
  );
  const data = res.json();
  return data;
};

export default async function ProductLayout({ children }: Props) {
   let topbarData = null;
   try {
     topbarData = getTopbarData();
   } catch (error) {
     console.error("Session error:", error);
     // Continue without session - will be handled on client side
   }
  const session = await authSession();
  return (
    <ClientProviders session={session}>
      <Header topbarData={topbarData}/>
      <div>{children}</div>
      <ProductDetailsFooter />
    </ClientProviders>
  );
}
