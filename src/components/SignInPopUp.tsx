
"use client"; 

import { useState, useEffect } from "react";
import { X } from "lucide-react"; // install lucide-react or use a different icon

const SignInPopUp = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("bottomBannerDismissed");
    if (!dismissed) setIsVisible(true);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem("bottomBannerDismissed", "true");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 w-11/12 rounded-md mx-auto left-0 right-0 z-50 bg-white shadow-md flex items-center justify-between p-4 border-t md:hidden">
      <p className="text-sm font-medium">Sign in for the best experience</p>
      <div className="flex items-center gap-2">
        <button className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-blue-100 text-xs px-4 py-1 rounded-full font-semibold">
          Sign In
        </button>
        <button onClick={handleClose}>
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
};

export default SignInPopUp;
