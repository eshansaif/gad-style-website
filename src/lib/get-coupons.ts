export async function getCoupons(userId) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API}/public/coupon-list/${userId}`,
      { cache: "no-cache" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch coupons");
    }

    const data = await res.json();
    return data?.data || []; // return array of coupons
  } catch (error) {
    console.error("Error fetching coupons:", error);
    return [];
  }
}
