import React, { useEffect, useState } from "react";
import {
  useFilterContext,
  type FilterContextType,
} from "../context/FilterContext";

interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}
const SideBar = () => {
  const filterContext = useFilterContext();
  const {
    category,
    setCategory,
    filterQuery,
    setFilterQuery,
    keyWord,
    setKeyWord,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
  } = filterContext as FilterContextType;
  console.log("====================filterCOntext", filterContext);
  const [categories, setCategories] = useState<string[]>([]);
  const [keywords] = useState<string[]>([
    "apple",
    "watch",
    "Fashion",
    "trend",
    "shoes",
    "shirt",
  ]);

  const handleKeywordSelect = (keyWord: string) => {
    console.log("=======keyword", keyWord);
    setKeyWord(keyWord);
  };

  const handleMaxPriceSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMaxPrice(parseInt(e.target.value));
  };

  const handleMinPriceSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    setMinPrice(parseInt(e.target.value));
  };

  const handleReset = () => {
    setCategory("");
    setFilterQuery("");
    setKeyWord("");
    setMinPrice(0);
    setMaxPrice(0);
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data: FetchResponse = await response.json();
        const uniqueCategories: string[] | [] = Array.from(
          new Set(data.products.map((product) => product.category)),
        );
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);
  return (
    <div className="w-64 p-5 h-screen">
      <h1 className="text-2xl font-bold mb-10 mt-4"> React Store </h1>
      <section>
        <input
          type="text"
          className="border-2 rounded px-2 sm:mb-0 mb-2"
          placeholder="Search product"
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
        />

        <div className="flex justify-center items-center w-full">
          <input
            type="text"
            className="border-2 mt-2 mr-1 py-3 mb-3  rounded  w-full"
            placeholder="MIN"
            value={Number.isNaN(minPrice) ? "" : minPrice}
            onChange={(e) => handleMinPriceSelect(e)}
          />
          <input
            type="text"
            className="border-2 mt-2 ml-1 py-3 mb-3 rounded  w-full"
            placeholder="MAX"
            value={Number.isNaN(maxPrice) ? "" : maxPrice}
            onChange={(e) => handleMaxPriceSelect(e)}
          />
        </div>

        <section className=" mb-5">
          <h1 className="text-xl font-semibold mb-3">Categories</h1>
          <div className="flex-col">
            {categories.map((el, index) => (
              <div key={index} className="flex  items-center mb-3">
                <input
                  type="radio"
                  id={el}
                  name="category"
                  value={el}
                  className="mr-2 w-[16px] h-[16px] cursor-pointer"
                  onChange={(e) => setCategory(e.target.value)}
                  checked={
                    category.toLowerCase() === el.toLowerCase()
                  }
                />
                <label className="cursor-pointer" htmlFor={el}>
                  {el.toUpperCase()}
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className=" mb-5">
          <h1 className="text-xl font-semibold mb-3">Keywords</h1>
          <div className="flex-col">
            {keywords.map((keyword, index) => (
              <div key={index} className="flex  items-center mb-2">
                <button
                  id={keyword}
                  onClick={() => handleKeywordSelect(keyword)}
                  className={` ${keyword == keyWord ? "bg-gray-300" : ""}  w-full border-1  hover:bg-gray-300 transition-all duration-300 ease-in-out hover:scale-105 px-2 py-0.5 cursor-pointer`}
                >
                  {keyword.toUpperCase()}
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => handleReset()}
            className="bg-black text-white w-full py-2 hover:scale-105 duration-500 ease-in-out cursor-pointer"
          >
            Reset Filters
          </button>
        </section>
      </section>
    </div>
  );
};

export default SideBar;
