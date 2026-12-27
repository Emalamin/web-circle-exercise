import { useEffect, useState } from "react";
import MenuItem from "../components/MenuItem/MenuItem.jsx";

import styles from "./RestaurantView.module.css";
import NavBar from "../components/NavBar/NavBar.jsx";
import SearchField from "../components/SearchField/SearchField.jsx";

const RestaurantView = () => {
  const [dishes, setDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!searchTerm.trim()) {
      setDishes([]);
      return;
    }

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`,
        { signal: controller.signal }
      )
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to fetch dishes");
          }
          return res.json();
        })
        .then((result) => {
          setDishes(result.meals ?? []);
        })
        .catch((error) => {
          if (error.name !== "AbortError") {
            setDishes([]);
          }
        });
    }, 500);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [searchTerm]);

  return (
    <>
      <NavBar>
        <h1>ReDI React Restaurant</h1>

        <SearchField
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </NavBar>

      <div className={styles.restaurantWrapper}>
        <div className={styles.menu}>
          {dishes.length > 0 ? (
            dishes.map((dish) => (
              <MenuItem dish={dish} key={dish.idMeal} />
            ))
          ) : (
            <p>No dishes found :(</p>
          )}
        </div>
      </div>
    </>
  );
};

export default RestaurantView;
