import React, {
  createContext,
  useContext,
  type ReactElement,
  type ReactNode,
} from "react";

export type FilterContextType = {
  filterQuery: string;
  setFilterQuery: (filter: string) => void;
  keyWord: string;
  setKeyWord: (keyWord: string) => void;
  minPrice: number;
  setMinPrice: (minPrice: number) => void;
  maxPrice: number;
  setMaxPrice: (maxPrice: number) => void;
  category: string;
  setCategory: (category: string) => void;
};

export const FilterContext = createContext<FilterContextType | undefined>(
  undefined,
);

export const FilterContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [filterQuery, setFilterQuery] = React.useState<string>("");
  const [keyWord, setKeyWord] = React.useState<string>("");
  const [minPrice, setMinPrice] = React.useState<number>(0);
  const [maxPrice, setMaxPrice] = React.useState<number>(0);
  const [category, setCategory] = React.useState<string>("");

  return (
    <FilterContext.Provider
      value={{
        filterQuery,
        setFilterQuery,
        category,
        setCategory,
        keyWord,
        setKeyWord,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => {
  const context: FilterContextType | undefined = useContext(FilterContext);
  return context;
};
