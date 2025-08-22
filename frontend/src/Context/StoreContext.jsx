import { createContext, useEffect, useState } from "react";
import { food_list, menu_list } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const url = "https://tomato-food-del-backend-p1ni.onrender.com"
    const [food_list, setFoodList] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [token, setToken] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const addToCart = async (itemId) => {
        try {
            if (!cartItems[itemId]) {
                setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
            }
            else {
                setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
            }
            if (token) {
                await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
            }
        } catch (error) {
            console.error("Error adding to cart:", error);
            toast.error("Failed to add item to cart");
        }
    }

    const removeFromCart = async (itemId) => {
        try {
            if (cartItems[itemId] > 0) {
                setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
                if (cartItems[itemId] === 1) {
                    setCartItems((prev) => {
                        const newCart = { ...prev };
                        delete newCart[itemId];
                        return newCart;
                    });
                }
            }
            if (token) {
                await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
            }
        } catch (error) {
            console.error("Error removing from cart:", error);
            toast.error("Failed to remove item from cart");
        }
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    }

    const fetchFoodList = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(url + "/api/food/list");
            if (response.data.success) {
                setFoodList(response.data.data);
            } else {
                setError("Failed to fetch food items");
                toast.error("Failed to load menu items");
            }
        } catch (error) {
            console.error("Error fetching food list:", error);
            setError("Network error");
            toast.error("Failed to connect to server");
        } finally {
            setLoading(false);
        }
    }

    const loadCartData = async (token) => {
        try {
            const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } });
            if (response.data.success) {
                setCartItems(response.data.cartData || {});
            }
        } catch (error) {
            console.error("Error loading cart:", error);
            // Don't show error toast for cart loading as it's not critical
        }
    }

    const clearCart = () => {
        setCartItems({});
    }

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            if (localStorage.getItem("token")) {
                setToken(localStorage.getItem("token"))
                await loadCartData({ token: localStorage.getItem("token") })
            }
        }
        loadData()
    }, [])

    const contextValue = {
        url,
        food_list,
        menu_list,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        token,
        setToken,
        loadCartData,
        setCartItems,
        loading,
        error,
        clearCart
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )

}

export default StoreContextProvider;
