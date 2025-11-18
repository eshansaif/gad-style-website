import serverFetchPromise from "@/lib/serverFetchPromise";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { noImage } from "@/app/(products)/products/[id]/layout";

type category = {
  id: number;
  name: string;
  description: string | null;
  image_url: string;
  banner: string;
  is_featured: number;
  user_id: number;
};

export default async function Categories() {
  const { data: categories } = await serverFetchPromise(
    `public/featured-categories/${process.env.NEXT_PUBLIC_USER_ID}`
  );

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");

  return (
    <div className="w-full hidden md:block bg-white py-2 lg:py-4 lg:pt-6">
      <div className="w-full container px-4">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-lg  lg:text-xl font-bold text-gray-800 mb-1">
            Shop by Category
          </h2>
          <p className="text-gray-600 text-sm lg:text-base">
            Discover our wide range of products
          </p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex  justify-center items-center gap-6">
          <Carousel className="w-full ">
            <CarouselContent className="-ml-2 py-10">
              {categories.map((category: category) => (
                <CarouselItem key={category.id} className="basis-[10%]">
                  <Link
                     href={`/products/category/${category?.id}/${slugify(
                              category?.name
                            )}`}
                    className="flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 hover:-translate-y-2"
                  >
                    <div className="w-20 h-20 xl:w-28 xl:h-28 rounded-full bg-gray-200 flex items-center justify-center mb-3 group-hover:shadow-sm group-hover:shadow-blue-100 transition-all duration-300 p-2">
                      <Image
                        src={category.image_url || noImage}
                        alt={category.name}
                        width={90}
                        height={90}
                        className="object-contain group-hover:scale-105 transition-transform rounded-full duration-300 border-2 border-white"
                      />
                    </div>
                    <span className="text-xs uppercase font-medium text-gray-700 text-center leading-tight group-hover:text-cyan-600 transition-colors duration-300">
                      {category.name}
                    </span>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="cursor-pointer" />
            <CarouselNext className="cursor-pointer" />
          </Carousel>
        </div>
      </div>
    </div>
  );
}
