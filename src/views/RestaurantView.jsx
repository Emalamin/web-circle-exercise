import { useEffect, useState } from "react";
import Cart from "../components/Cart/Cart.jsx";
import MenuItem from "../components/MenuItem/MenuItem.jsx";
import styles from "./RestaurantView.module.css";
import NavBar from "../components/NavBar/NavBar.jsx";
import SearchField from "../components/SearchField/SearchField.jsx";
import DiscountPopUp from "../components/DiscountPopUp/DiscountPopUp.jsx";

const RestaurantView = () => {
  const [dishes, setDishes] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("a");

  const handleMenuClick = (name) => {
    if (selectedItems.includes(name)) {
      setSelectedItems(selectedItems.filter((item) => item !== name));
    } else {
      setSelectedItems([...selectedItems, name]);
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`,
        { signal: controller.signal }
      )
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to fetch");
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

        <Cart
          selectedItems={selectedItems}
          onClear={() => setSelectedItems([])}
        />
      </NavBar>

      <div className={styles.restaurantWrapper}>
        <div className={styles.menu}>
          {dishes.length > 0 ? (
            dishes.map((dish) => (
              <MenuItem
                dish={dish}
                key={dish.idMeal}
                onClick={handleMenuClick}
                isSelected={selectedItems.includes(dish.strMeal)}
              />
            ))
          ) : (
            <p>No dishes found :(</p>
          )}
        </div>
      </div>

      {selectedItems.length >= 3 && (
        <DiscountPopUp>
          <strong>🎉 You unlocked a 10% discount!</strong>
        </DiscountPopUp>
      )}
    </>
  );
};

export default RestaurantView;
