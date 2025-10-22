"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { Button } from "../ui/button";

type AttributeItem = {
  id: number;
  name: string;
  [key: string]: unknown;
};

export type ProductAttributes = Record<string, AttributeItem[]>;

type attributes = {
  [key: string]: ProductAttributes;
  onImageChange: (key: string, id: number) => void;
  selectedStorage : number;
  selectedColor : number;
};

const ProductAttributes = ({
  attributes,
  onImageChange,
  selectedStorage,
  selectedColor
}: attributes) => {

  const allAttributes = Object.entries(attributes);
  if (allAttributes.length === 0) {
    return null;
  }

  //   console.log(selectedItem);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {allAttributes.map(([name, values]) => (
        <div key={name} className="space-y-3">
          {/* Attribute type label */}
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-foreground">{name}</h3>
            <span className="text-xs text-muted-foreground">
              ({values.length})
            </span>
          </div>

          {/* Attribute values */}
          <div className="flex flex-wrap gap-2">
            {values.map((item, idx) => (
              <Button
                onClick={() => {
                  onImageChange(name, item.id);
                }}
                key={`${name}-${idx}`}
                className={cn(
                  "inline-flex items-center px-3 py-1.5",
                  "text-sm font-medium",
                  "bg-secondary text-secondary-foreground",
                  "rounded-md",
                  "border border-border",
                  "transition-all duration-200",
                  "hover:bg-primary hover:text-primary-foreground hover:border-primary",
                  "cursor-pointer",
                  `${
                    name === "Storage" && selectedStorage === item.id
                      ? "bg-primary text-primary-foreground"
                      : ""
                  }`,
                  `${
                    name === "Color" && selectedColor === item.id
                      ? "bg-primary text-primary-foreground"
                      : ""
                  }`
                )}
              >
                {item.name}
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductAttributes;
