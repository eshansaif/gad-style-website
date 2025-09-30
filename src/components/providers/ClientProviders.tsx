// "use client"

// import type React from "react"
// import { Provider } from "react-redux"
// // import { SessionProvider } from "next-auth/react"
// // import { Toaster } from "react-hot-toast"
// import { store } from "@/store/store"
// import { useEffect } from "react"
// import { useAppDispatch } from "@/store/hooks"
// import { loadCartFromStorage } from "@/store/slices/cartSlice"
// import { Toaster } from "sonner"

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
//   // session,
// }: {
//   children: React.ReactNode
//   // session: any
// }) {
//   return (
//     // <SessionProvider session={session} refetchInterval={0} refetchOnWindowFocus={false}>
//       <Provider store={store}>
//         <CartInitializer />
//         <Toaster
//         richColors
//           position="top-right"

//         />
//         {children}
//       </Provider>
//     // </SessionProvider>
//   )
// }

"use client";

import type React from "react";
import { Provider } from "react-redux";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { store } from "@/store/store";
import { useEffect } from "react";
import { useAppDispatch } from "@/store/hooks";
import { loadCartFromStorage } from "@/store/slices/cartSlice";

function CartInitializer() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Only load cart from storage on client side
    if (typeof window !== "undefined") {
      dispatch(loadCartFromStorage());
    }
  }, [dispatch]);

  return null;
}

export function ClientProviders({
  children,
  session,
}: {
  children: React.ReactNode;
  session?: any;
}) {
  return (
    <SessionProvider
      session={session}
      refetchInterval={0}
      refetchOnWindowFocus={false}
    >
      <Provider store={store}>
        <CartInitializer />
        <Toaster richColors position="bottom-right" />
        {children}
      </Provider>
    </SessionProvider>
  );
}
