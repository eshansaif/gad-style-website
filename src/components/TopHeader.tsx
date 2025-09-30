"use client"
import Link from "next/link";
import { use } from "react"
import Marquee from "react-fast-marquee"

interface Topbar {
  id: number;
  title: string;
  user_id: number;
  description: string | null;
  link: string | null;
  status: boolean;
  priority: number;
  created_at: string;
  updated_at : string;
}

interface Settings {
  bg_color: string;
}

interface ApiResponse {
  status: number;
  success: boolean;
  message: string;
  topbars: Topbar[];
  settings: Settings;
}

interface Props {
  data: Promise<ApiResponse>;
}

const TopHeader =  ({data} : Props) => {
  const promoMessages = use(data);
  return (
    <>
      <div
        style={{ backgroundColor: promoMessages?.settings?.bg_color}}
        className="relative w-full text-white z-[9999999] hidden md:block albert-sans"
      >
        {/* Marquee text */}
        <Marquee
          gradient={false}
          speed={50}
          pauseOnHover
          className="text-xs font-semibold tracking-widest py-1.5 pt-1.5 flex items-center"
        >
          {promoMessages &&
            promoMessages?.topbars &&
            promoMessages?.topbars?.length &&
            promoMessages.topbars.map((msg, index) => (
              <Link href={msg.link ?? "#"} key={msg.id}>
                <span
                  key={index}
                  className="flex items-center mx-5 whitespace-nowrap"
                >
                  <span>{msg?.title}</span>
                  {index !== promoMessages.topbars.length - 1 && (
                    <span className="mx-5 text-white select-none">—</span>
                  )}
                </span>
              </Link>
            ))}
        </Marquee>
      </div>
    </>
  );
}

export default TopHeader
