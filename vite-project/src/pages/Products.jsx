import {
  useMemo,
  useEffect,
  useState
} from "react";

import {
  useSearchParams
} from "react-router-dom";

import ProductCard
  from "../compnents/ProductCard";

import {
  useShop
} from "../context/ShopContext";

export default function Products({
  defaultGender = "All",
  featuredOnly = false,
  uniqueOnly = false
}) {

  const {
    products
  } = useShop();

  const [params] =
    useSearchParams();

  const [category, setCategory] =
    useState(
      params.get("category") || "All"
    );

  const [gender, setGender] =
    useState(
      params.get("gender") || defaultGender
    );

  useEffect(() => {
    setCategory(params.get("category") || "All");
    setGender(params.get("gender") || defaultGender);
  }, [params, defaultGender]);

  const [maxPrice, setMaxPrice] =
    useState(5000);

  const [sort, setSort] =
    useState("featured");

  const search =
    params.get("search") || "";

  const filtered =
    useMemo(() => {

      let list =
        products.filter(product =>
          (!featuredOnly || product.id <= 23)

          &&

          (gender !== "Men" || product.id >= 49 && product.id <= 75)

          &&

          (gender !== "Kids" || product.id >= 76 && product.id <= 87)

          &&

          (
            category === "All" ||
            product.category === category
          )

          &&

          (
            gender === "All" ||
            product.gender === gender
          )

          &&

          product.price <= maxPrice

          &&

          product.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
        );

      if (
        params.get("new") === "true"
      ) {

        list =
          list.filter(
            product =>
              product.badge === "NEW" ||
              product.id > 8
          );

      }

      if (uniqueOnly) {
        const seenImages = new Set();

        list = list.filter(product => {
          if (seenImages.has(product.image)) {
            return false;
          }

          seenImages.add(product.image);
          return true;
        });
      }

      if (sort === "low") {

        list.sort(
          (a, b) =>
            a.price - b.price
        );

      }

      if (sort === "high") {

        list.sort(
          (a, b) =>
            b.price - a.price
        );

      }

      if (sort === "rating") {

        list.sort(
          (a, b) =>
            b.rating - a.rating
        );

      }

      return list;

    }, [
      products,
      category,
      gender,
      maxPrice,
      sort,
      search,
      params,
      featuredOnly,
      uniqueOnly
    ]);

  return (

    <section className="section products-page">

      <div className="page-title">

        <span className="eyebrow">
          SHOESTREET COLLECTION
        </span>

        <h1>
          {search
            ? `Search: "${search}"`
            : "All Footwear"}
        </h1>

        <p>
          {filtered.length}
          {" "}
          products found
        </p>

      </div>

      <div className="shop-layout">

        <aside className="filters">

          <h3>
            FILTERS
          </h3>

          <label>
            Category
          </label>

          <select
            value={category}
            onChange={e =>
              setCategory(
                e.target.value
              )
            }
          >

            <option>All</option>
            <option>Sneakers</option>
            <option>Sports</option>
            <option>Casual</option>
            <option>Formal</option>
            <option>Sandals</option>
            <option>School</option>
            <option>Boots</option>

          </select>


          <label>
            Gender
          </label>

          <select
            value={gender}
            onChange={e =>
              setGender(
                e.target.value
              )
            }
          >

            <option>All</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>

          </select>


          <label>
            Maximum Price:
            ₹{maxPrice}
          </label>

          <input
            type="range"
            min="500"
            max="5000"
            step="100"
            value={maxPrice}
            onChange={e =>
              setMaxPrice(
                Number(e.target.value)
              )
            }
          />

        </aside>


        <div className="results">

          <div className="sortbar">

            <span>
              Showing {filtered.length}
              {" "}
              results
            </span>

            <select
              value={sort}
              onChange={e =>
                setSort(
                  e.target.value
                )
              }
            >

              <option value="featured">
                Featured
              </option>

              <option value="low">
                Price: Low to High
              </option>

              <option value="high">
                Price: High to Low
              </option>

              <option value="rating">
                Top Rated
              </option>

            </select>

          </div>

          <div className="product-grid">

            {filtered.map(product => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

          {!filtered.length && (

            <div className="empty">

              <h2>
                No shoes found
              </h2>

              <p>
                Try changing your filters.
              </p>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}