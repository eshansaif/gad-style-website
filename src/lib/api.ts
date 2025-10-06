import { ApiResponse } from "@/components/Footer"
import { ApiResponseMenuData, ApiResponseTopBar } from "@/components/Header"

export async function getCategoriesFromServer() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/categories/${process.env.NEXT_PUBLIC_USER_ID}`,
    {
      next: { revalidate: 60 }, // ✅ ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch categories")
  }

  return res.json();
}

export async function getNewArrivalsFromServer() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/new-arrivals/${process.env.NEXT_PUBLIC_USER_ID}`,
    {
      next: { revalidate: 300 }, // ✅ ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch new arrivals")
  }

  return res.json()
}

export async function getSlidersFromServer() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/sliders/${process.env.NEXT_PUBLIC_USER_ID}`,
    {
      next: { revalidate: 300 },
    }
  );
  
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Failed to fetch sliders:", res.status, errorText);
    throw new Error(`Failed to fetch sliders. Status ${res.status}`);
  }

  return res.json();
}

export async function getBannerFromServer() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/banners/${process.env.NEXT_PUBLIC_USER_ID}`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    const errorText = await res.text()
    console.error("Failed to fetch banners:", res.status, errorText)
    throw new Error("Failed to fetch banners")
  }

  return res.json();
}



export const getTopbarData = async (): Promise<ApiResponseTopBar> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/topbars/${process.env.NEXT_PUBLIC_USER_ID}`,
    { next: { revalidate: 300 } }
  );
  const data = res.json();
  return data;
};

export const getMenuData = async () : Promise<ApiResponseMenuData> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/headers/${process.env.NEXT_PUBLIC_USER_ID}`,
    { next: { revalidate: 300 } }
  );
  const data = res.json();
  return data;
}

export const getFooterData = async () : Promise<ApiResponse> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/footers/${process.env.NEXT_PUBLIC_USER_ID}`,
    { next: { revalidate: 300 } }
  );
  if (!res.ok) {
    const errorText = await res.text();
    console.log(errorText);
    throw new Error(`Failed to fetch footer. Status ${res.status}`);
  }
  const data = res.json();
  return data;
}



export const getProducts = async (page = 1) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/v1/publlic/products/userwise?user_id=188&page=${page}&per_page=20`
  );
  const data = await res.json();
  return data;
};