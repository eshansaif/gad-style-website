"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { LucidePenLine, Star } from "lucide-react";
import { Badge } from "../ui/badge";
import Image from "next/image";
import WriteReviewModal from "./write-review-modal";
import { Dialog, DialogContent } from "../ui/dialog";
import DOMPurify from "isomorphic-dompurify";
import { PlayCircle } from "lucide-react";

interface ApiReview {
  id: number;
  product_id: number;
  user_id: number;
  customer_id: number;
  rating: number;
  comment: string;
  images?: string[];
  approved: boolean;
  created_at: string;
  updated_at: string;
  customer?: {
    id: number;
    name: string;
    email: string;
    image?: string | null;
    mobile_number?: string;
  };
}

interface ReviewSummary {
  average_rating: number;
  total_reviews: number;
  rating_counts: Record<string, string>;
}

interface ApiResponse {
  success: boolean;
  data: ApiReview[];
  summary: ReviewSummary;
  pagination: {
    current_page: number;
    last_page: number;
    total: number;
  };
}

interface ProductTabsProps {
  reviewsData: ApiResponse | null;
}

const CustomerReviews = ({ reviewsData, productId }: ProductTabsProps) => {
  // fallback safe destructuring
  const summary = reviewsData?.summary ?? {
    average_rating: 0,
    total_reviews: 0,
    rating_counts: { "5": "0", "4": "0", "3": "0", "2": "0", "1": "0" },
  };

  const reviews = reviewsData?.data ?? [];

  console.log(reviewsData);

  // Calculate total for rating breakdown progress bars
  const totalReviews = Number(summary.total_reviews) || 1; // avoid division by zero

  const [viewer, setViewer] = useState<{
    open: boolean;
    url: string;
    isVideo: boolean;
  }>({
    open: false,
    url: "",
    isVideo: false,
  });

  // ---------- Pagination Logic ----------
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 5;
  const totalPages = Math.ceil(reviews.length / reviewsPerPage) || 1;

  const startIndex = (currentPage - 1) * reviewsPerPage;
  const currentReviews = reviews.slice(startIndex, startIndex + reviewsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Card className="bg-white border border-gray-200 shadow-sm z-[999]">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-start text-2xl font-bold text-gray-900">
            Customer Reviews
          </CardTitle>
          <button
            className=" text-blue-800 flex items-center gap-2 text-sm font-semibold cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <LucidePenLine size={20} />
            Write a Review
          </button>
          <WriteReviewModal
            open={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            productId={productId}
          />
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {/* ---------- LEFT COLUMN (Summary) ---------- */}
          <div className="lg:w-1/3">
            <div className="text-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">
                {summary.average_rating?.toFixed(1) ?? "0.0"}
              </div>
              <div className="flex justify-center mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(Number(summary.average_rating))
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600">{summary.total_reviews} reviews</p>
            </div>

            <div className="mt-6 space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-2">
                  <span className="text-sm w-2">{rating}</span>
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          (Number(summary.rating_counts?.[rating] || 0) /
                            totalReviews) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="text-sm w-4">
                    {summary.rating_counts?.[rating] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ---------- RIGHT COLUMN (Individual Reviews) ---------- */}
          <div className="lg:w-2/3">
            <div className="space-y-6">
              {currentReviews.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  No reviews yet. Be the first to share your thoughts!
                </p>
              ) : (
                currentReviews.map((review) => {
                  const reviewerName =
                    review.customer?.name || "Anonymous User";
                  const reviewDate = new Date(
                    review.created_at
                  ).toLocaleDateString();
                  const images =
                    review.images && review.images.length ? review.images : [];

                  return (
                    <div
                      key={review.id}
                      className="border-b border-gray-200 pb-6"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">
                            {reviewerName.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="font-semibold text-gray-900">
                              {reviewerName}
                            </span>
                            <Badge className="bg-green-100 text-green-800 text-xs border-0">
                              Verified Purchase
                            </Badge>
                            <span className="text-gray-500 text-sm">
                              — {reviewDate}
                            </span>
                          </div>

                          <div
                            className="prose prose-sm max-w-none text-gray-700 mb-4 leading-relaxed"
                            dangerouslySetInnerHTML={{
                              __html: DOMPurify.sanitize(review.comment || ""),
                            }}
                          />

                          {/* -------- Review Images / Videos -------- */}
                          {images.length > 0 && (
                            <div className="flex gap-2 flex-wrap mb-4">
                              {images.map((mediaUrl, index) => {
                                const lower = mediaUrl.toLowerCase();
                                const isVideo =
                                  lower.endsWith(".mp4") ||
                                  lower.endsWith(".mov") ||
                                  lower.endsWith(".webm") ||
                                  lower.endsWith(".ogg");

                                return (
                                  <button
                                    key={index}
                                    title="View"
                                    onClick={() =>
                                      setViewer({
                                        open: true,
                                        url: mediaUrl,
                                        isVideo,
                                      })
                                    }
                                    className="relative group w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden border border-gray-200 focus:outline-none  cursor-pointer"
                                  >
                                    {isVideo ? (
                                      <>
                                        <video
                                          src={mediaUrl}
                                          className="w-full h-full object-cover pointer-events-none"
                                        />
                                        <PlayCircle className="absolute inset-0 m-auto h-6 w-6 text-white opacity-90 drop-shadow group-hover:opacity-100" />
                                      </>
                                    ) : (
                                      <Image
                                        src={
                                          mediaUrl.startsWith("http")
                                            ? mediaUrl
                                            : `https://${mediaUrl}`
                                        }
                                        alt={`Review media ${index + 1}`}
                                        width={80}
                                        height={80}
                                        className="w-full h-full object-cover"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* ---------- Media Viewer Popup ---------- */}
                          {viewer.open && (
                            <Dialog
                              open={viewer.open}
                              onOpenChange={(v) =>
                                setViewer({ ...viewer, open: v })
                              }
                            >
                              <DialogContent className="max-w-4xl p-3 sm:p-4 bg-black/90">
                                {viewer.isVideo ? (
                                  <video
                                    src={viewer.url}
                                    controls
                                    autoPlay
                                    className="w-full h-auto rounded-md"
                                  />
                                ) : (
                                  <Image
                                    src={
                                      viewer.url.startsWith("http")
                                        ? viewer.url
                                        : `https://${viewer.url}`
                                    }
                                    alt="preview"
                                    width={900}
                                    height={600}
                                    className="w-full h-auto rounded-md"
                                  />
                                )}
                              </DialogContent>
                            </Dialog>
                          )}

                          {/* <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>Was this helpful?</span>
                            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                              👍 {review["helpful"] ?? 0}
                            </button>
                            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                              👎 {review["notHelpful"] ?? 0}
                            </button>
                          </div> */}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 text-xs font-semibold text-gray-600">
              <p className="mb-2 sm:mb-0 text-gray-600">
                Showing {reviews.length > 0 ? startIndex + 1 : 0} -{" "}
                {Math.min(startIndex + reviewsPerPage, reviews.length)} of{" "}
                {summary.total_reviews} reviews
              </p>

              {reviews.length > reviewsPerPage && (
                <div className="flex gap-2 justify-end mt-2 sm:mt-0">
                  <button
                    onClick={handlePrev}
                    disabled={currentPage === 1}
                    className={`px-3 py-1 border rounded-md transition-colors ${
                      currentPage === 1
                        ? "text-gray-400 border-gray-300 cursor-not-allowed"
                        : "text-blue-600 border-blue-400 hover:bg-blue-50"
                    }`}
                  >
                    Previous
                  </button>

                  <span className="self-center">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className={`px-3 py-1 border rounded-md transition-colors ${
                      currentPage === totalPages
                        ? "text-gray-400 border-gray-300 cursor-not-allowed"
                        : "text-blue-600 border-blue-400 hover:bg-blue-50"
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomerReviews;
