import React from "react";
import { useShop } from "../context/ShopContext";

const ShopByCategories = () => {
  const { products } = useShop();

  function getCategoryFirstImages(productsArray) {
    const categoryMap = new Map();

    for (const product of productsArray) {
      // If we haven't recorded this category yet, save its first image
      if (!categoryMap.has(product.category)) {
        categoryMap.set(product.category, product.image);
      }
    }

    // Convert the Map back into your desired array format
    return Array.from(categoryMap, ([category, firstImage]) => ({
      category,
      firstImage,
    }));
  }

  return (
    <div className="my-12 px-5">
      <div className="w-full my-max-width mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="border-2 border-green-500 w-1 h-6 bg-green-500 rounded-2xl"></div>
          <p className="font-semibold text-2xl">Shop By Categories</p>
        </div>

        <div className="flex items-center justify-start gap-5 overflow-x-scroll over scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {getCategoryFirstImages(products).map((category) => (
            <div className="text-center">
              <div className="h-28 w-28 border rounded-full mb-2">
                <img src={category.firstImage} className="h-full w-full rounded-full" alt="" />
              </div>
              <p className="font-semibold">{ category.category }</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    
  );
};

export default ShopByCategories;
