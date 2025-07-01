import Categories from "../Components/Categories";
import EventSection from "../Components/EventSection";
import FlashDeals from "../Components/FlashDeals";
import HeroPage from "../Components/HeroPage";
import InfiniteProducts from "../Components/InfiniteProducts";

export const userId = 188;
export const fetcher = (url) => fetch(url).then((res) => res.json());

export default async function Home() {
  // const response = await fetch(
  //   `${process.env.NEXT_PUBLIC_API}/public/categories/${userId}`,
  //   { cache: "no-cache" }
  // );
  // const data = await response.json();

  // const promotionRes = await fetch(
  //   `${process.env.NEXT_PUBLIC_API}/latest-ecommerce-offer-list/${userId}`
  // );
  // const promotion = await promotionRes.json();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/get-sliders/${userId}`,
    { cache: "no-cache" }
  );
  const slider = await res.json();

  const bannerRes = await fetch(
    `${process.env.NEXT_PUBLIC_API}/get-banners/${userId}`,
    {
      cache: "no-cache",
    }
  );
  const banner = await bannerRes.json();

  const categoriesRes = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/categories/${userId}`,
    {
      cache: "no-cache",
    }
  );
  const categories = await categoriesRes.json();

  // const brandsRes = await fetch(
  //   `${process.env.NEXT_PUBLIC_API}/public/brands/${userId}`,
  //   {
  //     cache: "no-cache",
  //   }
  // );
  // const brands = await brandsRes.json();

  return (
    <>
      {/* <PromotionModal promotionBanner={promotion?.data} /> */}
      <HeroPage slider={slider} banner={banner} data={categories} />
      <Categories></Categories>
      <EventSection></EventSection>
      <FlashDeals></FlashDeals>
      <InfiniteProducts></InfiniteProducts>
    </>
  );
}
