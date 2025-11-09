"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { X, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { FaApple, FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";

export default function SignInPopUp() {
  const [activeTab, setActiveTab] = useState<"signin" | "register">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [otp, setOtp] = useState("");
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


  // login

 const handleSignIn = async (e) => {
  e.preventDefault();

  if (
      
      !formData.phone ||
      !formData.email ||
      !formData.password
    ) {
      toast.error("Please fill in all fields");
      return;
    }
  setIsLoading(true);

  try {
    // Step 1️⃣: Call backend directly (not signIn yet)
    const res = await fetch("https://www.outletexpense.xyz/api/customer-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
        user_id: '215',
      }),
    });
    const data = await res.json();

    console.log(data);



    if (res.ok && data.customer) {
      // toast.success("Login successful, please verify OTP.");
     setIsOtpModalOpen(true);
    // setIsOpen(false)
      
      // Step 2️⃣: Send OTP
      await fetch("https://www.outletexpense.xyz/api/public/get-customer-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formData.phone,
          user_id: 215,
        }),
      });

    } else {
      toast.error(data.message || "Login failed");
    }
  } catch (err) {
    console.error(err);
    toast.error("Something went wrong");
  } finally {
    setIsLoading(false);
  }
};




 

  


  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // if (
    //   !formData.firstName ||
    //   !formData.lastName ||
    //   !formData.phone ||
    //   !formData.email ||
    //   !formData.password
    // ) {
    //   toast.error("Please fill in all fields");
    //   return;
    // }

    registerUser()

    setIsLoading(true);

    // try {
     
    //   const otpResponse = await fetch(
    //     "https://www.outletexpense.xyz/api/public/get-customer-otp",
    //     {
    //       method: "POST",
    //       headers: { "Content-Type": "application/json" },
    //       body: JSON.stringify({
    //         phone: formData.phone,
    //         user_id: 215,
    //       }),
    //     }
    //   );

    //   const otpData = await otpResponse.json();

    //   if (otpData.status === 200) {
    //     setIsOpen(false);
    //     setIsOtpModalOpen(true);
    //     toast.success("OTP sent successfully!");
    //   } else {
    //     toast.error(otpData.message || "Failed to send OTP");
    //   }
    // } catch (error) {
    //   console.error("OTP error:", error);
    //   toast.error("Something went wrong while sending OTP");
    // } finally {
    //   setIsLoading(false);
    // }
  };

  // ✅ Step 2: After user enters OTP → Verify OTP via set-customer-otp API
const handleVerifyOtp = async () => {
  if (otp.length !== 4) return toast.error("Enter 4-digit OTP");

  setIsLoading(true);
  try {
    const res = await fetch(
      "https://www.outletexpense.xyz/api/public/set-customer-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formData.phone,
          user_id: 215,
          otp_code: otp,
        }),
      }
    );
    const data = await res.json();
    console.log('data after otp verified:',data);
    if (data.status === 200 && data?.token) {
  toast.success("OTP verified!");

  // ✅ Create NextAuth session with token + user
  await signIn("credentials", {
    redirect: true,
    token: data.token,
    customer: JSON.stringify(data.customer), 
    callbackUrl: "/dashboard",
  });
} else {
      toast.error(data.message || "Invalid OTP");
    }
  } catch (error) {
    console.error(error);
    toast.error("OTP verification failed");
  } finally {
    setIsLoading(false);
  }
};


  // Register user after OTP success
  const registerUser = async () => {
    try {
      const registerResponse = await fetch(
        "https://www.outletexpense.xyz/api/customer-registration",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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

      const registerData = await registerResponse.json();

      if (registerResponse.ok && registerData.success) {
        toast.success("Registration successful! Please sign in.");
        setIsOtpModalOpen(false);
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          password: "",
        });
      } else {
        toast.error(registerData.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Something went wrong during registration");
    }
  };

// Signin
  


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
//     <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999999999] p-4">
//       <div className="bg-white rounded-lg p-8 w-full max-w-md mx-4 relative shadow-2xl">
//         <button
//           onClick={handleClose}
//           className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
//         >
//           <X size={24} />
//         </button>

//         {/* Tabs */}
//         <div className="flex mb-8">
//           <button
//             onClick={() => setActiveTab("register")}
//             className={`flex-1 pb-2 text-center cursor-pointer transition-colors ${
//               activeTab === "register"
//                 ? "text-blue-500 border-b-2 border-blue-500"
//                 : "text-gray-500 hover:text-gray-700"
//             }`}
//           >
//             Register
//           </button>
//           <button
//             onClick={() => setActiveTab("signin")}
//             className={`flex-1 pb-2 text-center transition-colors cursor-pointer ${
//               activeTab === "signin"
//                 ? "text-blue-500 border-b-2 border-blue-500"
//                 : "text-gray-500 hover:text-gray-700"
//             }`}
//           >
//             Sign in
//           </button>
//         </div>

//         {/* Sign In Form */}
//         {activeTab === "signin" && (
//           <form onSubmit={handleSignIn} className="space-y-4">
//             <div>
//               <Input
//                 type="email"
//                 name="email"
//                 placeholder="Email Address"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 // required
//                 className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>
//             <div>
//               <Input
//                 type="tel"
//                 name="phone"
//                 placeholder="Enter your number"
//                 value={formData.phone}
//                 onChange={handleInputChange}
//                 required
//                 className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>

//             <div className="relative">
//               <Input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 // required
//                 className="w-full p-3 border border-gray-300 rounded-md pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//               >
//                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//               </button>
//             </div>

//             <div className="text-right">
//               <a href="#" className="text-blue-500 text-sm hover:underline">
//                 Forgot password
//               </a>
//             </div>

//             <Button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-blue-500 hover:bg-blue-800 text-white py-3 rounded-md font-medium transition-colors"
//             >
//               {isLoading ? "Signing in..." : "Sign in"}
//             </Button>
//           </form>
//         )}

//         {/* Register Form */}
//         {activeTab === "register" && (
//           <form onSubmit={handleRegister} className="space-y-4">
//             <div className="grid grid-cols-2 gap-4">
//               <Input
//                 type="text"
//                 name="firstName"
//                 placeholder="First Name"
//                 value={formData.firstName}
//                 onChange={handleInputChange}
//                 required
//                 className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//               <Input
//                 type="text"
//                 name="lastName"
//                 placeholder="Last Name"
//                 value={formData.lastName}
//                 onChange={handleInputChange}
//                 required
//                 className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>

//             <Input
//               type="tel"
//               name="phone"
//               placeholder="Phone Number"
//               value={formData.phone}
//               onChange={handleInputChange}
//               required
//               className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             />

//             <Input
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               value={formData.email}
//               onChange={handleInputChange}
//               // required
//               className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             />

//             <div className="relative">
//               <Input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 // required
//                 className="w-full p-3 border border-gray-300 rounded-md pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//               >
//                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//               </button>
//             </div>

//             <Button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-blue-500 hover:bg-blue-800 text-white py-3 rounded-md font-medium transition-colors"
//             >
//              {isLoading ? "Processing..." : "Register"}
//             </Button>
//           </form>
//         )}

//          {/* OTP Modal */}
//       {isOtpModalOpen && (
//   <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//     <div className="bg-white p-6 rounded-2xl shadow-2xl w-80 relative animate-fadeIn">
//       {/* Close Button */}
//       <button
//         onClick={() => setIsOtpModalOpen(false)}
//         className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 transition-colors"
//         aria-label="Close"
//       >
//         ✕
//       </button>

//       <h2 className="text-lg font-semibold mb-3 text-center text-gray-800">
//         Enter OTP
//       </h2>

//       <p className="text-sm text-gray-500 mb-4 text-center">
//         Please enter the 4-digit code sent to your phone
//       </p>

//       <div className="flex justify-center gap-3 mb-5">
//         {[0, 1, 2, 3].map((i) => (
//           <input
//             key={i}
//             id={`otp-${i}`}
//             type="text"
//             maxLength={1}
//             value={otp[i] || ""}
//             onChange={(e) => {
//               const val = e.target.value.replace(/\D/, "");
//               const newOtp = otp.split("");
//               newOtp[i] = val;
//               setOtp(newOtp.join(""));

//               // move to next input automatically
//               if (val && i < 3) {
//                 const next = document.getElementById(`otp-${i + 1}`);
//                 next?.focus();
//               }
//             }}
//             onKeyDown={(e) => {
//               if (e.key === "Backspace" && !otp[i] && i > 0) {
//                 const prev = document.getElementById(`otp-${i - 1}`);
//                 prev?.focus();
//               }
//             }}
//             className="w-12 h-12 text-center text-lg font-semibold border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
//           />
//         ))}
//       </div>

//       <button
//         onClick={handleVerifyOtp}
//         disabled={isLoading || otp.length < 4}
//         className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60 transition-all"
//       >
//         {isLoading ? "Verifying..." : "Verify OTP"}
//       </button>
//     </div>
//   </div>
// )}


   

      
       
//       </div>
//     </div>

<>
       
         <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm  transition duration-500 ease-in-out">
           <div
             className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl"
             role="dialog"
             aria-modal="true"
             aria-labelledby="login-title"
           >
             <button
               aria-label="Close"
               onClick={handleClose}
               className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
             >
               <span className="text-2xl leading-none">×</span>
             </button>

             <div className="p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
               {/* Logo and title (styled similar to the provided screenshot) */}
               <div className="flex items-center justify-center gap-2 mb-6">
                 <Image src='/gadcheap-02.png' alt="logo" width={200} height={200} className="w-28"></Image>
               </div>

               <h2 id="login-title" className="text-xl sm:text-2xl font-semibold text-center mb-6">
                 {activeTab === "signin" ? 'Log In to your Account' : 'Register your Account'}
               </h2>

               {/* Tabs */}
               <div className="mb-6 flex border-b border-gray-200">
                 <button
                   onClick={() => setActiveTab("signin")}
                   className={`flex-1 pb-2 cursor-pointer text-center transition-colors ${
                     activeTab === "signin"
                       ? "text-blue-800 border-b-2 border-blue-800 font-medium"
                       : "text-gray-500 hover:text-gray-700"
                   }`}
                 >
                   Login
                 </button>
                 <button
                   onClick={() => setActiveTab("register")}
                   className={`flex-1 cursor-pointer pb-2 text-center transition-colors ${
                     activeTab === "register"
                       ? "text-blue-800 border-b-2 border-blue-800 font-medium"
                       : "text-gray-500 hover:text-gray-700"
                   }`}
                 >
                   Register
                 </button>
               </div>

               {/* LOGIN: Phone only */}
               {activeTab === "signin" && (
                 <form onSubmit={handleSignIn} className="space-y-4">
                   <div className="text-left">
                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                       Email
                     </label>
                     <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
                       
                       <input
                         id="email"
                         name="email"
                         inputMode="email"
                         
                         placeholder="Enter your email"
                         value={formData.email}
                        onChange={handleInputChange}
                         className="w-full px-3 py-3 outline-none"
                         
                       />
                     </div>
                     
                   </div>

                   <div className="text-left">
                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                       Password
                     </label>
                     <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
                       
                       <input
                         id="password"
                         name="password"
                         type="password"
                         
                         placeholder="Enter your password"
                         value={formData.password}
                        onChange={handleInputChange}
                         className="w-full px-3 py-3 outline-none"
                         
                       />
                     </div>
                     
                   </div>
                   
                   <div className="text-left">
                     <label htmlFor="login-phone" className="block text-sm font-medium text-gray-700 mb-2">
                       Mobile Number
                     </label>
                     <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
                       <span className="px-3 flex items-center bg-gray-50 text-gray-700 border-r border-gray-200 select-none">
                         +88
                       </span>
                       <input
                         id="phone"
                         name="phone"
                         inputMode="numeric"
                         autoComplete="tel"
                         placeholder="Enter Here"
                         value={formData.phone}
                        onChange={handleInputChange}
                         className="w-full px-3 py-3 outline-none"
                         
                       />
                     </div>
                     
                   </div>

                   <button
                     type="submit"
                     className="w-full rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 cursor-pointer font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                   >
                     Continue
                   </button>

                   <p className="text-center text-xs text-gray-500">
                     By clicking on proceed, you agree to the{" "}
                     <a className="text-blue-800 hover:underline" href="#" aria-label="Terms of Use">
                       Terms of Use
                     </a>{" "}
                     &{" "}
                     <a className="text-blue-800 hover:underline" href="#" aria-label="Privacy Policy">
                       Privacy Policy
                     </a>
                     .
                   </p>

                 <div className="w-full flex flex-col items-center gap-4">
      
       <div className="flex items-center w-full">
         <div className="flex-1 h-px bg-gray-300"></div>
         <span className="px-3 text-gray-500 text-sm">Or Login with</span>
         <div className="flex-1 h-px bg-gray-300"></div>
       </div>

      
       <div className="flex gap-4">
         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
           <FcGoogle size={24} />
         </button>

         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
           <FaFacebook size={22} className="text-blue-800" />
         </button>

         <button className="w-12 cursor-pointer h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 border border-gray-200">
           <FaApple size={24} className="text-black" />
         </button>
       </div>
     </div> 

      <p className="mt-5 text-center font-medium text-xs text-gray-600">
                     Don&apos;t have an account?{" "}
                     <button 
                     onClick={()=>setActiveTab("register")}
                     className="text-blue-800 hover:underline" aria-label="Terms of Use">
                       Register now
                     </button>
                     .
                   </p>
                 </form>
               )}

               {/* REGISTER: name, phone, email */}
               {activeTab === "register" && (
                 <form onSubmit={handleRegister} className="space-y-4">
                   <div>
                     <label htmlFor="reg-name" className="block text-sm font-medium text-gray-700 mb-2">
                       Full Name
                     </label>
                     <input
                       id="reg-name"
                       name="reg-name"
                       placeholder="Enter your name"
                       value={formData.firstName}
                      onChange={handleInputChange}
                       className="w-full px-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                     />
                   </div>
                   <div>
                     <label htmlFor="reg-phone" className="block text-sm font-medium text-gray-700 mb-2">
                       Mobile Number
                     </label>
                     <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
                       <span className="px-3 flex items-center bg-gray-50 text-gray-700 border-r border-gray-200 select-none">
                         +88
                       </span>
                       <input
                         id="reg-phone"
                         name="reg-phone"
                         inputMode="numeric"
                         autoComplete="tel"
                         placeholder="Enter Here"
                         value={formData.phone}
                         onChange={handleInputChange}
                         className="w-full px-3 py-3 outline-none"
                       />
                     </div>
                   </div>
                   <div>
                     <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 mb-2">
                       Email
                     </label>
                     <input
                       id="reg-email"
                       name="reg-email"
                       type="email"
                       placeholder="you@example.com"
                       value={formData.email}
                onChange={handleInputChange}
                       className="w-full px-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                     />
                   </div>

                   {/* {regError && <p className="text-sm text-red-600">{regError}</p>}
                   {regSuccess && <p className="text-sm text-green-600">{regSuccess}</p>} */}

                   <button
                     type="submit"
                     className="w-full rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 font-medium  transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                   >
                     Create Account
                   </button>

                   <div className="w-full flex flex-col items-center gap-4">
       {/* Divider */}
       <div className="flex items-center w-full">
         <div className="flex-1 h-px bg-gray-300"></div>
         <span className="px-3 text-gray-500 text-sm">Or SignUp with</span>
         <div className="flex-1 h-px bg-gray-300"></div>
       </div>

       {/* Social Buttons */}
       <div className="flex gap-4">
         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
           <FcGoogle size={24} />
         </button>

         <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer border border-gray-200">
           <FaFacebook size={22} className="text-blue-800" />
         </button>

         <button className="w-12 cursor-pointer h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 border border-gray-200">
           <FaApple size={24} className="text-black" />
         </button>
       </div>
     </div>

                   <p className="mt-5 text-center font-medium text-xs text-gray-600">
                     Already have an account?{" "}
                     <button 
                     onClick={()=>setActiveTab("signin")}
                     className="text-blue-800 hover:underline" aria-label="Terms of Use">
                       Login now
                     </button>
                     .
                   </p>
                 </form>
               )}
             </div>
           </div>
         </div>
       

       {/* OTP MODAL */}
       {/* {isOtpOpen && (
         <div className="fixed inset-0 z-[999999] backdrop-blur-sm flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
           <div
             className="relative w-full max-w-sm rounded-xl bg-white p-8 px-16 shadow-xl"
             role="dialog"
             aria-modal="true"
             aria-labelledby="otp-title"
           >
             <button
               aria-label="Close"
               onClick={closeOtp}
               className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
             >
               <span className="text-2xl leading-none">×</span>
             </button>

             <h3 id="otp-title" className="text-lg sm:text-xl font-semibold text-center">
               Enter OTP
             </h3>
             <p className="mt-2 text-center text-sm text-gray-600">
               We sent a 4-digit code to <span className="font-medium">+88 {formatPhone(loginPhone || regPhone)}</span>
             </p>

             <div className="mt-5 flex items-center justify-center gap-2 sm:gap-3">
               {otpDigits.map((d, i) => (
                 <input
                   key={i}
                   ref={(el) => (otpRefs.current[i] = el)}
                   type="text"
                   inputMode="numeric"
                   aria-label={`OTP digit ${i + 1}`}
                   value={d}
                   onChange={(e) => handleOtpChange(i, e.target.value)}
                   onKeyDown={(e) => handleOtpKeyDown(i, e)}
                   onPaste={handleOtpPaste}
                   className="w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                 />
               ))}
             </div>

             <div className="mt-4 text-center text-sm text-gray-600">
               {otpCounter > 0 ? (
                 <span>Resend code in {otpCounter}s</span>
               ) : (
                 <button
                   type="button"
                   onClick={resendOtp}
                   disabled={resending}
                   className="text-blue-800 hover:underline disabled:opacity-60"
                 >
                   {resending ? "Resending..." : "Resend OTP"}
                 </button>
               )}
             </div>

             <div className="mt-6 flex flex-col sm:flex-row gap-1.5">
               <button
                 type="button"
                 onClick={() => {
                    Close OTP and re-open Login with the same event-based pattern
                   closeOtp()
                   window.dispatchEvent(new Event("openSignInModal"))
                 }}
                 className="w-full rounded-l-full border border-gray-300 py-2 font-medium text-sm hover:bg-gray-50 cursor-pointer"
               >
                 Edit Number
               </button>
               <button
                 type="button"
                 disabled={!canVerify}
                 onClick={verifyOtp}
                 className="w-full rounded-r-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 font-medium text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
               >
                 Verify
               </button>
             </div>
           </div>
         </div>
       )} */}


       {isOtpModalOpen &&  (
   <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-[9999999]">
     <div className="bg-white p-6 rounded-2xl shadow-2xl w-80 relative animate-fadeIn">
       {/* Close Button */}
       <button
         onClick={() => setIsOtpModalOpen(false)}
         className="absolute cursor-pointer top-3 right-3 text-gray-500 hover:text-gray-700 transition-colors"
         aria-label="Close"
       >
         ✕
       </button>

       <h2 className="text-lg font-semibold mb-3 text-center text-gray-800">
         Enter OTP
       </h2>

       <p className="text-sm text-gray-500 mb-4 text-center">
         Please enter the 4-digit code sent to your phone
       </p>

       <div className="flex justify-center gap-3 mb-5">
         {[0, 1, 2, 3].map((i) => (
           <input
             key={i}
             id={`otp-${i}`}
             type="text"
             maxLength={1}
             value={otp[i] || ""}
             onChange={(e) => {
               const val = e.target.value.replace(/\D/, "");
               const newOtp = otp.split("");
               newOtp[i] = val;
               setOtp(newOtp.join(""));

            //move to next input automatically
               if (val && i < 3) {
                 const next = document.getElementById(`otp-${i + 1}`);
                 next?.focus();
               }
             }}
             onKeyDown={(e) => {
               if (e.key === "Backspace" && !otp[i] && i > 0) {
                 const prev = document.getElementById(`otp-${i - 1}`);
                 prev?.focus();
               }
             }}
             className="w-12 h-12 text-center text-lg font-semibold border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-purple-200 outline-none transition-all"
           />
         ))}
       </div>

       <button
         onClick={handleVerifyOtp}
         disabled={isLoading || otp.length < 4}
         className="w-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] cursor-pointer hover:bg-blue-700 text-white py-2 rounded-lg disabled:opacity-60 transition-all"
       >
         {isLoading ? "Verifying..." : "Verify OTP"}
       </button>
     </div>
   </div>
 )}
     </>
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

