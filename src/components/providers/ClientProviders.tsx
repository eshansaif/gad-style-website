// "use client"

// import type React from "react"
// import { Provider } from "react-redux"
// import { SessionProvider } from "next-auth/react"
// import { store } from "@/src/store/store"
// import { useEffect } from "react"
// import { useAppDispatch } from "@/src/store/hooks"
// import { loadCartFromStorage } from "@/src/store/slices/cartSlice"

// function CartInitializer() {
//   const dispatch = useAppDispatch()

//   useEffect(() => {
//     // Only load cart from storage on client side
//     if (typeof window !== "undefined") {
//       dispatch(loadCartFromStorage())
//     }
//   }, [dispatch])

//   return null
// }

// export function ClientProviders({
//   children,
//   session,
// }: {
//   children: React.ReactNode
//   session: any
// }) {
//   return (
//     <SessionProvider session={session} refetchInterval={0} refetchOnWindowFocus={false}>
//       <Provider store={store}>
//         <CartInitializer />
//         {children}
//       </Provider>
//     </SessionProvider>
//   )
// }




"use client"

import type React from "react"
import { Provider } from "react-redux"
// import { SessionProvider } from "next-auth/react"
import { Toaster } from "react-hot-toast"
import { store } from "@/store/store"
import { useEffect } from "react"
import { useAppDispatch } from "@/store/hooks"
import { loadCartFromStorage } from "@/store/slices/cartSlice"

function CartInitializer() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    // Only load cart from storage on client side
    if (typeof window !== "undefined") {
      dispatch(loadCartFromStorage())
    }
  }, [dispatch])

  return null
}

export function ClientProviders({
  children,
  // session,
}: {
  children: React.ReactNode
  // session: any
}) {
  return (
    // <SessionProvider session={session} refetchInterval={0} refetchOnWindowFocus={false}>
      <Provider store={store}>
        <CartInitializer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#1f2937",
              color: "#f9fafb",
              border: "1px solid #374151",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "500",
            },
            success: {
              iconTheme: {
                primary: "#10b981",
                secondary: "#f9fafb",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#f9fafb",
              },
            },
          }}
        />
        {children}
      </Provider>
    // </SessionProvider>
  )
}
