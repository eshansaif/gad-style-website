// import Header from "@/src/components/layout/Header"
import type React from "react"
import { getCategoriesFromServer } from "@/src/lib/api" // import the function
import { Header } from "@/src/components/layout/Header"
import Footer from "@/src/components/layout/Footer"

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const categories = await getCategoriesFromServer()

  console.log(categories)

  return (
    <div className="">
      {/* You can pass categories to Header or use them here */}
      <Header data={categories} />

      <main className="flex-1 bg-[#F9F9F7]">{children}</main>

      <Footer />

      {/* <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built with Next.js 15, TypeScript, and shadcn/ui.
          </p>
        </div>
      </footer> */}
    </div>
  )
}
