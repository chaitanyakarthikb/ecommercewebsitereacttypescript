import React, { useEffect, useState, useRef } from "react";
import {
  useFilterContext,
  type FilterContextType,
} from "../context/FilterContext";
import { Tally3 } from "lucide-react";
import axios from "axios";
import BookCard from "./BookCard";

const MainComponent = () => {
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

  const [products, setProducts] = useState<any[]>([]);
  const [filterProducts, setFilterProducts] = useState<any[]>(products);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [dropDownMenu, setDropDownMenu] = useState(false);
  const itemsPerPage = 12;

  useEffect(() => {
    let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${itemsPerPage * currentPage}`;

    if (keyWord) {
      url = `https://dummyjson.com/products/search?q=${keyWord}`;
    }

    axios
      .get(url)
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((err) => console.log(err));
  }, [keyWord, currentPage]);

  useEffect(() => {
    let filtered = [...products];

    if (category) {
      filtered = filtered.filter((product) => product.category === category);
    }

    if (minPrice !== 0) {
      filtered = filtered.filter((product) => product.price >= minPrice);
    }

    if (maxPrice !== 0) {
      filtered = filtered.filter((product) => product.price <= maxPrice);
    }

    if (filterQuery) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(filterQuery.toLowerCase())
      );
    }

    if (filter) {
      switch (filter) {
        case "Cheap":
          filtered.sort((a, b) => a.price - b.price);
          break;
        case "Expensive":
          filtered.sort((a, b) => b.price - a.price);
          break;
        case "Popular":
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
    }

    setFilterProducts(filtered);
  }, [category, filterQuery, minPrice, maxPrice, filter, products]);

  useEffect(() => {
    console.log("==================filterProducts", filterProducts);
    console.log("==================products", products);
  }, [filterProducts, products])

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropDownMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const getPaginationNumbers = () => {

    const paginationWindow = [];
    const windowSize = 2;

    let start = Math.max(1, currentPage - windowSize);
    let end = currentPage + windowSize;

    if (filterProducts.length < itemsPerPage) {
      end = currentPage;
    }

    for (let i = start; i <= end; i++) {
      paginationWindow.push(i);
    }

    return (
      <div className="flex justify-center">
        {paginationWindow.map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`border cursor-pointer border-gray-300 px-4 py-2 mx-1 rounded-full ${currentPage === page ? "bg-black text-white hover:bg-gray-700" : "hover:bg-gray-100"
              }`}
          >
            {page}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="p-5">
      <h1>This is my Main Component</h1>
      <section className="xl:w-[70rem] lg:w-[55rem] sm:w-[40rem] xs:w-[20rem] p-5">
        <div className="mb-5">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="relative mb-5 mt-5" ref={dropdownRef}>
              <button
                onClick={() => setDropDownMenu(!dropDownMenu)}
                className="border cursor-pointer px-4 py-2 rounded-full flex items-center"
              >
                <Tally3 className="mr-2" />
                {filter === "all"
                  ? "Filter"
                  : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>

              {dropDownMenu && (
                <div className="absolute bg-white border border-gray-300 rounded mt-2 w-full sm:w-40 z-10">
                  {["Cheap", "Expensive", "Popular"].map((option) => (
                    <button
                      key={option}
                      onClick={() => { setFilter(option); setDropDownMenu(false) }}
                      className="block px-4 py-2 w-full text-left hover:bg-gray-200 cursor-pointer"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {filterProducts?.length > 0 ? filterProducts.map((product) => (
            <BookCard key={product.id} product={product} />
          )) : (
            <div className="col-span-4 text-center mt-10 text-gray-500 text-lg font-medium">
              No products found
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-center mt-8">


          <div className="flex flex-wrap justify-between w-full">
            <div>
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} className="border cursor-pointer border-gray-300 px-4 py-2 mx-1 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">Previous</button>
            </div>
            {getPaginationNumbers()}
            <div>
              <button disabled={filterProducts.length < itemsPerPage} onClick={() => setCurrentPage(currentPage + 1)} className="border cursor-pointer border-gray-300 px-4 py-2 mx-1 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">Next</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default MainComponent;
