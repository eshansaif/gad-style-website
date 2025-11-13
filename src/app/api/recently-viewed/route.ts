import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const data = await req.json();
  const product = data.product;

  const cookieStore = cookies();
  const existing = cookieStore.get("recentlyViewed")?.value;
  let viewedProducts = existing ? JSON.parse(existing) : [];

  // Remove duplicate
  viewedProducts = viewedProducts.filter((p: any) => p.id !== product.id);

  // Add new product to start
  viewedProducts.unshift(product);

  // Limit to 10
  if (viewedProducts.length > 10) viewedProducts.pop();

  // Set cookie (7 days)
  const res = NextResponse.json({ success: true });
  res.cookies.set("recentlyViewed", JSON.stringify(viewedProducts), {
    httpOnly: false,
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return res;
}

export async function GET() {
  const cookieStore = cookies();
  const existing = cookieStore.get("recentlyViewed")?.value;
  const viewedProducts = existing ? JSON.parse(existing) : [];
  return NextResponse.json({ data: viewedProducts });
}
