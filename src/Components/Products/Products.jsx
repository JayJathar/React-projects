import React from "react";
import { Link } from "react-router-dom";
import "./Products.css";
import useProducts from "../../Hooks/useProducts";

function Product() {
  const {
    data,
    loading,
    search,
    setSearch,
    sortType,
    setSortType,
    currentPage,
    setCurrentPage,
    totalPages,
  } = useProducts();
  if (loading) return <p>Loading...</p>;
  return (
    <div className="Product-main">
      <div className="product-heading">
        <h1 className="heading">Products Section</h1>

        <form className="Form">
          <div className="search">
            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="Sort-dropdown"
            value={sortType}
            onChange={(e) => {
              setSortType(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">Sort By</option>
            <option value="price-low">Price Low → High</option>
            <option value="price-high">Price High → Low</option>
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
          </select>
        </form>
      </div>
      <div className="products-container">
        {data.length === 0 ? (
          <p className="no-result">No results found!</p>
        ) : (
          data.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="product-link"
            >
              <div className="product-card">
                <img
                  className="product-img"
                  src={item.images[0]}
                  alt={item.title}
                />
                <h3>{item.title}</h3>
                <p className="price">₹{item.price}</p>
                <p className="desc">{item.description}</p>
              </div>
            </Link>
          ))
        )}
      </div>
      <div className="pagination">
        <button
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Product;
