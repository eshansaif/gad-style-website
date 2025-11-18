"use client";
import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Star } from "lucide-react";
import { useSession } from "next-auth/react";
import dynamic from "next/dynamic";
import { useParams, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";

interface WriteReviewModalProps {
  open: boolean;
  onClose: () => void;
}

const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  productId,
  open,
  onClose,
}) => {
  const { data: session, status } = useSession();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async () => {
    if (status !== "authenticated") {
      toast.error("Please log in to post a review.");
      return;
    }
    if (!rating) {
      toast.error("Please select a rating.");
      return;
    }

    try {
      const token = session?.accessToken;
      if (!token) {
        toast.error("Missing access token.");
        return;
      }

      setLoading(true);

      let uploadedPaths: string[] = [];

      // ⬇️ Upload images/videos first
      if (files.length > 0) {
        const formData = new FormData();
        files.forEach((f) => formData.append("pictures[]", f));
        formData.append("user_id", String(process.env.NEXT_PUBLIC_USER_ID));

        const uploadRes = await axios.post(
          `${process.env.NEXT_PUBLIC_API}/customer/multiple-file-upload`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        if (uploadRes?.data?.success && Array.isArray(uploadRes.data.path)) {
          uploadedPaths = uploadRes.data.path.map(
            (p: { path: string }) => p.path
          );
        }
      }

      // ⬇️ Submit review
      await axios.post(
        `${process.env.NEXT_PUBLIC_API}/customer/save-customer-review`,
        {
          product_id: productId,
          sales_id: null,
          customer_id: session.customer.id,
          rating,
          comment,
          images: uploadedPaths,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(
        "Thank you for sharing your review! It will be visible soon after approval."
      );

      // reset
      setFiles([]);
      setComment("");
      setRating(0);
      onClose();
    } catch (error: any) {
      console.error(error);
      toast.error(
        error?.response?.data?.message ||
          "Failed to submit review. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  const modules = {
    toolbar: [
      ["bold", "italic", "underline", "strike"],
      [{ header: 1 }, { header: 2 }],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ align: [] }],
      ["link", "image", "video"],
      ["clean"],
    ],
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl sm:max-w-2xl p-6 sm:p-8 overflow-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">
            Write a Review
          </DialogTitle>
        </DialogHeader>

        {status !== "authenticated" ? (
          <div className="py-12 text-center text-gray-600">
            Please log in to write a review.
          </div>
        ) : (
          <div className="space-y-6">
            {/* Rating */}
            <div>
              <Label className="text-sm font-semibold mb-2 block text-gray-700">
                Your Rating
              </Label>
              <div className="flex gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={28}
                    onClick={() => setRating(i + 1)}
                    className={`cursor-pointer transition-colors ${
                      i < rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Comment */}
            <div>
              <Label className="text-sm font-semibold mb-2 block text-gray-700">
                Your Review
              </Label>
              <ReactQuill
                value={comment}
                onChange={setComment}
                modules={modules}
                theme="snow"
                placeholder="Write your experience here..."
                className="bg-white rounded-md"
              />
            </div>

            {/* File Upload */}
            <div>
              <Label className="text-sm font-semibold mb-2 block text-gray-700">
                Upload Images / Videos
              </Label>
              <Input
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleFileChange}
              />
              {files.length > 0 && (
                <p className="text-sm text-gray-500 mt-1">
                  {files.length} file(s) selected
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="flex justify-end">
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md"
              >
                {loading ? "Submitting..." : "Submit Review"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default WriteReviewModal;
