import { useEffect, useState } from "react";

const ITEMS_PER_PAGE = 10;

const useProducts = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  const skip = (currentPage - 1) * ITEMS_PER_PAGE;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  let sortBy = "";
  let order = "";

  switch (sortType) {
    case "price-low":
      sortBy = "price";
      order = "asc";
      break;
    case "price-high":
      sortBy = "price";
      order = "desc";
      break;
    case "name-asc":
      sortBy = "title";
      order = "asc";
      break;
    case "name-desc":
      sortBy = "title";
      order = "desc";
      break;
    default:
      break;
  }

  useEffect(() => {
    let apiUrl = `https://dummyjson.com/products?limit=${ITEMS_PER_PAGE}&skip=${skip}`;
    if (sortBy) {
      apiUrl += `&sortBy=${sortBy}&order=${order}`;
    }
    fetch(apiUrl)
      .then((res) => res.json())
      .then((result) => {
        setData(result.products);
        setTotal(result.total);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [currentPage, sortType]);

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );
  return {
    data: filteredData,
    loading,
    search,
    setSearch,
    sortType,
    setSortType,
    currentPage,
    setCurrentPage,
    totalPages,
  };
};

export default useProducts;
