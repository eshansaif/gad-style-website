"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { X, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";

export default function SignInPopUp() {
  const [activeTab, setActiveTab] = useState<"signin" | "register">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
  });
  const searchParams = useSearchParams();
  const isLoggedIn = searchParams.get('callbackUrl');
  console.log(isLoggedIn);

  const { data: session, status } = useSession();

  // Listen for custom events to open the modal
  useEffect(() => {
    const handleOpenSignIn = () => setIsOpen(true);
    window.addEventListener("openSignInModal", handleOpenSignIn);
    return () => {
      window.removeEventListener("openSignInModal", handleOpenSignIn);
    };
  }, []);

  useEffect(() => {
    if(isLoggedIn){
      setIsOpen(true)
    }
  },[isLoggedIn])

  // Close modal when user is authenticated
  useEffect(() => {
    if (status === "authenticated") {
      setIsOpen(false);
      toast.success("Welcome back! You're now signed in.");
    }
  }, [status]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        callbackUrl : isLoggedIn || "/dashboard"
      });

      if (result?.ok) {
        toast.success("Successfully signed in!");
        setIsOpen(false);
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          password: "",
        });
      
      } else {
        toast.error(
          result?.error || "Invalid email or password. Please try again."
        );
      }
    } catch (error) {
      console.error("Sign in error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.phone ||
      !formData.email ||
      !formData.password
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        "https://www.outletexpense.xyz/api/customer-registration",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            first_name: formData.firstName,
            last_name: formData.lastName,
            phone: formData.phone,
            email: formData.email,
            password: formData.password,
            user_id: 215,
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success(
          "Registration successful! Please sign in with your credentials."
        );
        setActiveTab("signin");
        // Clear form
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          password: "",
        });
      } else {
        toast.error(data.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    toast.loading("Connecting to Google...");

    try {
      const result = await signIn("google", {
        callbackUrl: "/",
        redirect: false,
      });

      if (result?.error) {
        toast.error("Google sign-in failed. Please try again.");
      }
    } catch (error) {
      console.error("Google sign-in error:", error);
      toast.error("Google sign-in failed. Please try again.");
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset form and state
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      password: "",
    });
    setActiveTab("signin");
    setShowPassword(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999999999] p-4">
      <div className="bg-white rounded-lg p-8 w-full max-w-md mx-4 relative shadow-2xl">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Tabs */}
        <div className="flex mb-8">
          <button
            onClick={() => setActiveTab("register")}
            className={`flex-1 pb-2 text-center cursor-pointer transition-colors ${
              activeTab === "register"
                ? "text-blue-500 border-b-2 border-blue-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Register
          </button>
          <button
            onClick={() => setActiveTab("signin")}
            className={`flex-1 pb-2 text-center transition-colors cursor-pointer ${
              activeTab === "signin"
                ? "text-blue-500 border-b-2 border-blue-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Sign in
          </button>
        </div>

        {/* Sign In Form */}
        {activeTab === "signin" && (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <Input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="text-right">
              <a href="#" className="text-blue-500 text-sm hover:underline">
                Forgot password
              </a>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-500 hover:bg-blue-800 text-white py-3 rounded-md font-medium transition-colors"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        )}

        {/* Register Form */}
        {activeTab === "register" && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <Input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                required
                className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <Input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />

            <Input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-500 hover:bg-blue-800 text-white py-3 rounded-md font-medium transition-colors"
            >
              {isLoading ? "Creating Account..." : "Register"}
            </Button>
          </form>
        )}

        {/* Google Login Only */}
        {/* <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          <div className="mt-4">
            <button
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-gray-700 font-medium">
                {isGoogleLoading ? "Connecting..." : "Continue with Google"}
              </span>
            </button>
          </div>
        </div> */}
      </div>
    </div>
  );
}



//---------------new form----------------

// "use client"

// import Image from "next/image"
// import React from "react"
// import { FaApple, FaFacebook, FaFacebookF } from "react-icons/fa"
// import { FcGoogle } from "react-icons/fc";


// export default function Page() {
//   return (
//     <main>
//       <SignInPopUp />
//     </main>
//   )
// }

// type Tab = "login" | "register"

// function SignInPopUp() {
//   const [activeTab, setActiveTab] = React.useState<Tab>("login")
//   const [isLoginOpen, setIsLoginOpen] = React.useState(false)
//   const [isOtpOpen, setIsOtpOpen] = React.useState(false)

//   // Login form state (phone only)
//   const [loginPhone, setLoginPhone] = React.useState("")
//   const [loginError, setLoginError] = React.useState<string | null>(null)

//   // Registration form state (name, phone, email)
//   const [regName, setRegName] = React.useState("")
//   const [regPhone, setRegPhone] = React.useState("")
//   const [regEmail, setRegEmail] = React.useState("")
//   const [regError, setRegError] = React.useState<string | null>(null)
//   const [regSuccess, setRegSuccess] = React.useState<string | null>(null)

//   // OTP state
//   const [otpDigits, setOtpDigits] = React.useState<string[]>(["", "", "", ""])
//   const [otpCounter, setOtpCounter] = React.useState(30)
//   const [resending, setResending] = React.useState(false)
//   const otpRefs = React.useRef<Array<HTMLInputElement | null>>([])

//   // Keep the SAME open behavior: listen to a custom event to open the login modal.
//   React.useEffect(() => {
//     const openLogin = () => setIsLoginOpen(true)
//     window.addEventListener("openSignInModal", openLogin)
//     return () => {
//       window.removeEventListener("openSignInModal", openLogin)
//     }
//   }, [])

//   // Close login modal and reset its state
//   const closeLogin = () => {
//     setIsLoginOpen(false)
//     setActiveTab("login")
//     setLoginPhone("")
//     setLoginError(null)
//     // also clear registration status when closing
//     setRegName("")
//     setRegPhone("")
//     setRegEmail("")
//     setRegError(null)
//     setRegSuccess(null)
//   }

//   // Close OTP modal and reset OTP-related state
//   const closeOtp = () => {
//     setIsOtpOpen(false)
//     setOtpDigits(["", "", "", ""])
//     setOtpCounter(30)
//     setResending(false)
//   }

//   // Login submit (phone only)
//   const onLoginContinue = (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoginError(null)
//     const clean = loginPhone.replace(/\D/g, "")
//     if (clean.length !== 10) {
//       setLoginError("Please enter a valid 10-digit mobile number.")
//       return
//     }
//     // Your API call to send OTP would go here.
//     // After sending OTP successfully:
//     setIsLoginOpen(false)
//     setIsOtpOpen(true)
//     // Focus the first OTP box when it renders
//     setTimeout(() => otpRefs.current[0]?.focus(), 0)
//   }

//   // Registration submit (name, phone, email)
//   const onRegister = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setRegError(null)
//     setRegSuccess(null)

//     const phoneClean = regPhone.replace(/\D/g, "")
//     const hasName = regName.trim().length > 1
//     const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail)

//     if (!hasName || phoneClean.length !== 10 || !emailOk) {
//       setRegError("Please enter valid name, 10-digit phone, and a valid email.")
//       return
//     }

//     // TODO: call your backend to register the user here.
//     // Simulate success:
//     await new Promise((r) => setTimeout(r, 500))
//     setRegSuccess("Registration successful. You can now log in with your phone number.")
//     setActiveTab("login")
//     setLoginPhone(phoneClean)
//   }

//   // OTP helpers
//   React.useEffect(() => {
//     if (!isOtpOpen) return
//     if (otpCounter <= 0) return
//     const t = setTimeout(() => setOtpCounter((c) => c - 1), 1000)
//     return () => clearTimeout(t)
//   }, [isOtpOpen, otpCounter])

//   const otpCode = otpDigits.join("")
//   const canVerify = otpCode.length === 4

//   const handleOtpChange = (idx: number, val: string) => {
//     const v = val.replace(/\D/g, "").slice(-1)
//     setOtpDigits((prev) => {
//       const next = [...prev]
//       next[idx] = v
//       return next
//     })
//     if (v && idx < 3) otpRefs.current[idx + 1]?.focus()
//   }

//   const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Backspace" && !otpDigits[idx] && idx > 0) otpRefs.current[idx - 1]?.focus()
//     if (e.key === "ArrowLeft" && idx > 0) otpRefs.current[idx - 1]?.focus()
//     if (e.key === "ArrowRight" && idx < 3) otpRefs.current[idx + 1]?.focus()
//   }

//   const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
//     const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4)
//     if (!pasted) return
//     e.preventDefault()
//     const next = new Array(6).fill("").map((_, i) => pasted[i] || "")
//     setOtpDigits(next)
//     const last = Math.min(pasted.length, 4) - 1
//     otpRefs.current[last >= 0 ? last : 0]?.focus()
//   }

//   const resendOtp = async () => {
//     setResending(true)
//     // TODO: call your backend to resend the OTP here.
//     await new Promise((r) => setTimeout(r, 700))
//     setOtpCounter(30)
//     setResending(false)
//   }

//   const verifyOtp = async () => {
//     if (!canVerify) return
//     // TODO: verify OTP with your backend here.
//     // On success, close OTP modal:
//     closeOtp()
//   }

//   return (
//     <>
//       {/* LOGIN / REGISTER MODAL */}
//       {isLoginOpen && (
//         <div className="fixed inset-0 z-[9999999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition duration-500 ease-in-out">
//           <div
//             className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl"
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="login-title"
//           >
//             <button
//               aria-label="Close"
//               onClick={closeLogin}
//               className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
//             >
//               <span className="text-2xl leading-none">×</span>
//             </button>

//             <div className="p-6 sm:p-8">
//               {/* Logo and title (styled similar to the provided screenshot) */}
//               <div className="flex items-center justify-center gap-2 mb-6">
//                 <Image src='/gadcheap-02.png' alt="logo" width={200} height={200} className="w-28"></Image>
//               </div>

//               <h2 id="login-title" className="text-xl sm:text-2xl font-semibold text-center mb-6">
//                 {activeTab === "login" ? 'Log In to your Account' : 'Register your Account'}
//               </h2>

//               {/* Tabs */}
//               <div className="mb-6 flex border-b border-gray-200">
//                 <button
//                   onClick={() => setActiveTab("login")}
//                   className={`flex-1 pb-2 cursor-pointer text-center transition-colors ${
//                     activeTab === "login"
//                       ? "text-blue-800 border-b-2 border-blue-800 font-medium"
//                       : "text-gray-500 hover:text-gray-700"
//                   }`}
//                 >
//                   Login
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("register")}
//                   className={`flex-1 cursor-pointer pb-2 text-center transition-colors ${
//                     activeTab === "register"
//                       ? "text-blue-800 border-b-2 border-blue-800 font-medium"
//                       : "text-gray-500 hover:text-gray-700"
//                   }`}
//                 >
//                   Register
//                 </button>
//               </div>

//               {/* LOGIN: Phone only */}
//               {activeTab === "login" && (
//                 <form onSubmit={onLoginContinue} className="space-y-4">
//                   <div className="text-left">
//                     <label htmlFor="login-phone" className="block text-sm font-medium text-gray-700 mb-2">
//                       Mobile Number
//                     </label>
//                     <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
//                       <span className="px-3 flex items-center bg-gray-50 text-gray-700 border-r border-gray-200 select-none">
//                         +88
//                       </span>
//                       <input
//                         id="login-phone"
//                         name="login-phone"
//                         inputMode="numeric"
//                         autoComplete="tel"
//                         placeholder="Enter Here"
//                         value={loginPhone}
//                         onChange={(e) => {
//                           const digits = e.target.value.replace(/\D/g, "").slice(0, 10)
//                           setLoginPhone(digits)
//                         }}
//                         className="w-full px-3 py-3 outline-none"
//                         aria-describedby={loginError ? "login-phone-error" : undefined}
//                       />
//                     </div>
//                     {loginError && (
//                       <p id="login-phone-error" className="mt-2 text-sm text-red-600">
//                         {loginError}
//                       </p>
//                     )}
//                   </div>

//                   <button
//                     type="submit"
//                     className="w-full rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 cursor-pointer font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
//                   >
//                     Continue
//                   </button>

//                   <p className="text-center text-xs text-gray-500">
//                     By clicking on proceed, you agree to the{" "}
//                     <a className="text-blue-800 hover:underline" href="#" aria-label="Terms of Use">
//                       Terms of Use
//                     </a>{" "}
//                     &{" "}
//                     <a className="text-blue-800 hover:underline" href="#" aria-label="Privacy Policy">
//                       Privacy Policy
//                     </a>
//                     .
//                   </p>

//                  <div className="w-full flex flex-col items-center gap-4">
//       {/* Divider */}
//       <div className="flex items-center w-full">
//         <div className="flex-1 h-px bg-gray-300"></div>
//         <span className="px-3 text-gray-500 text-sm">Or Login with</span>
//         <div className="flex-1 h-px bg-gray-300"></div>
//       </div>

//       {/* Social Buttons */}
//       <div className="flex gap-4">
//         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
//           <FcGoogle size={24} />
//         </button>

//         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
//           <FaFacebook size={22} className="text-blue-800" />
//         </button>

//         <button className="w-12 cursor-pointer h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 border border-gray-200">
//           <FaApple size={24} className="text-black" />
//         </button>
//       </div>
//     </div>

//      <p className="mt-5 text-center font-medium text-xs text-gray-600">
//                     Don&apos;t have an account?{" "}
//                     <button 
//                     onClick={()=>setActiveTab("register")}
//                     className="text-blue-800 hover:underline" aria-label="Terms of Use">
//                       Register now
//                     </button>
//                     .
//                   </p>
//                 </form>
//               )}

//               {/* REGISTER: name, phone, email */}
//               {activeTab === "register" && (
//                 <form onSubmit={onRegister} className="space-y-4">
//                   <div>
//                     <label htmlFor="reg-name" className="block text-sm font-medium text-gray-700 mb-2">
//                       Full Name
//                     </label>
//                     <input
//                       id="reg-name"
//                       name="reg-name"
//                       placeholder="Enter your name"
//                       value={regName}
//                       onChange={(e) => setRegName(e.target.value)}
//                       className="w-full px-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="reg-phone" className="block text-sm font-medium text-gray-700 mb-2">
//                       Mobile Number
//                     </label>
//                     <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
//                       <span className="px-3 flex items-center bg-gray-50 text-gray-700 border-r border-gray-200 select-none">
//                         +88
//                       </span>
//                       <input
//                         id="reg-phone"
//                         name="reg-phone"
//                         inputMode="numeric"
//                         autoComplete="tel"
//                         placeholder="Enter Here"
//                         value={regPhone}
//                         onChange={(e) => {
//                           const digits = e.target.value.replace(/\D/g, "").slice(0, 10)
//                           setRegPhone(digits)
//                         }}
//                         className="w-full px-3 py-3 outline-none"
//                       />
//                     </div>
//                   </div>
//                   {/* <div>
//                     <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 mb-2">
//                       Email
//                     </label>
//                     <input
//                       id="reg-email"
//                       name="reg-email"
//                       type="email"
//                       placeholder="you@example.com"
//                       value={regEmail}
//                       onChange={(e) => setRegEmail(e.target.value)}
//                       className="w-full px-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div> */}

//                   {/* {regError && <p className="text-sm text-red-600">{regError}</p>}
//                   {regSuccess && <p className="text-sm text-green-600">{regSuccess}</p>} */}

//                   <button
//                     type="submit"
//                     className="w-full rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 font-medium  transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
//                   >
//                     Create Account
//                   </button>

//                   <div className="w-full flex flex-col items-center gap-4">
//       {/* Divider */}
//       <div className="flex items-center w-full">
//         <div className="flex-1 h-px bg-gray-300"></div>
//         <span className="px-3 text-gray-500 text-sm">Or SignUp with</span>
//         <div className="flex-1 h-px bg-gray-300"></div>
//       </div>

//       {/* Social Buttons */}
//       <div className="flex gap-4">
//         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
//           <FcGoogle size={24} />
//         </button>

//         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
//           <FaFacebook size={22} className="text-blue-800" />
//         </button>

//         <button className="w-12 cursor-pointer h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 border border-gray-200">
//           <FaApple size={24} className="text-black" />
//         </button>
//       </div>
//     </div>

//                   <p className="mt-5 text-center font-medium text-xs text-gray-600">
//                     Already have an account?{" "}
//                     <button 
//                     onClick={()=>setActiveTab("login")}
//                     className="text-blue-800 hover:underline" aria-label="Terms of Use">
//                       Login now
//                     </button>
//                     .
//                   </p>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* OTP MODAL */}
//       {isOtpOpen && (
//         <div className="fixed inset-0 z-[999999] backdrop-blur-sm flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
//           <div
//             className="relative w-full max-w-sm rounded-xl bg-white p-8 px-16 shadow-xl"
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="otp-title"
//           >
//             <button
//               aria-label="Close"
//               onClick={closeOtp}
//               className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
//             >
//               <span className="text-2xl leading-none">×</span>
//             </button>

//             <h3 id="otp-title" className="text-lg sm:text-xl font-semibold text-center">
//               Enter OTP
//             </h3>
//             <p className="mt-2 text-center text-sm text-gray-600">
//               We sent a 4-digit code to <span className="font-medium">+88 {formatPhone(loginPhone || regPhone)}</span>
//             </p>

//             <div className="mt-5 flex items-center justify-center gap-2 sm:gap-3">
//               {otpDigits.map((d, i) => (
//                 <input
//                   key={i}
//                   ref={(el) => (otpRefs.current[i] = el)}
//                   type="text"
//                   inputMode="numeric"
//                   aria-label={`OTP digit ${i + 1}`}
//                   value={d}
//                   onChange={(e) => handleOtpChange(i, e.target.value)}
//                   onKeyDown={(e) => handleOtpKeyDown(i, e)}
//                   onPaste={handleOtpPaste}
//                   className="w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               ))}
//             </div>

//             <div className="mt-4 text-center text-sm text-gray-600">
//               {otpCounter > 0 ? (
//                 <span>Resend code in {otpCounter}s</span>
//               ) : (
//                 <button
//                   type="button"
//                   onClick={resendOtp}
//                   disabled={resending}
//                   className="text-blue-800 hover:underline disabled:opacity-60"
//                 >
//                   {resending ? "Resending..." : "Resend OTP"}
//                 </button>
//               )}
//             </div>

//             <div className="mt-6 flex flex-col sm:flex-row gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => {
//                   // Close OTP and re-open Login with the same event-based pattern
//                   closeOtp()
//                   window.dispatchEvent(new Event("openSignInModal"))
//                 }}
//                 className="w-full rounded-l-full border border-gray-300 py-2 font-medium text-sm hover:bg-gray-50 cursor-pointer"
//               >
//                 Edit Number
//               </button>
//               <button
//                 type="button"
//                 disabled={!canVerify}
//                 onClick={verifyOtp}
//                 className="w-full rounded-r-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 font-medium text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
//               >
//                 Verify
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   )
// }

// function formatPhone(p: string) {
//   const digits = p.replace(/\D/g, "").padStart(10, " ")
//   return `${digits.slice(0, 5)} ${digits.slice(5, 10)}`.trim()
// }

