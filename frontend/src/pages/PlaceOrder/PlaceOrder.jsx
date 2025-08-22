import React, { useContext, useEffect, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../Context/StoreContext'
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const PlaceOrder = () => {

    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: ""
    })

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const { getTotalCartAmount, token, food_list, cartItems, url, setCartItems } = useContext(StoreContext);

    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};
        
        if (!data.firstName.trim()) newErrors.firstName = "First name is required";
        if (!data.lastName.trim()) newErrors.lastName = "Last name is required";
        if (!data.email.trim()) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(data.email)) newErrors.email = "Please enter a valid email";
        if (!data.street.trim()) newErrors.street = "Street address is required";
        if (!data.city.trim()) newErrors.city = "City is required";
        if (!data.state.trim()) newErrors.state = "State is required";
        if (!data.zipcode.trim()) newErrors.zipcode = "Zip code is required";
        if (!data.country.trim()) newErrors.country = "Country is required";
        if (!data.phone.trim()) newErrors.phone = "Phone number is required";
        else if (!/^\d{10,}$/.test(data.phone.replace(/\D/g, ''))) newErrors.phone = "Please enter a valid phone number";
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const onChangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value
        setData(data => ({ ...data, [name]: value }))
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    }

    const placeOrder = async (e) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            let orderItems = [];
            food_list.map(((item) => {
                if (cartItems[item._id] > 0) {
                    let itemInfo = item;
                    itemInfo["quantity"] = cartItems[item._id];
                    orderItems.push(itemInfo)
                }
            }))
            let orderData = {
                address: data,
                items: orderItems,
                amount: getTotalCartAmount() + 5,
            }
            let response = await axios.post(url + "/api/order/place", orderData, { headers: { token } });
            if (response.data.success) {
                const { session_url } = response.data;
                window.location.replace(session_url);
            }
            else {
                toast.error("Something Went Wrong")
            }
        } catch (error) {
            console.error("Order placement error:", error);
            toast.error(error.response?.data?.message || "Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!token) {
            toast.error("to place an order sign in first")
            navigate('/cart')
        }
        else if (getTotalCartAmount() === 0) {
            navigate('/cart')
        }
    }, [token])

    return (
        <form onSubmit={placeOrder} className='place-order'>
            <div className="place-order-left">
                <p className='title'>Delivery Information</p>
                <div className="multi-field">
                    <div className="input-group">
                        <input 
                            type="text" 
                            name='firstName' 
                            onChange={onChangeHandler} 
                            value={data.firstName} 
                            placeholder='First name' 
                            className={errors.firstName ? 'error' : ''}
                            required 
                        />
                        {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                    </div>
                    <div className="input-group">
                        <input 
                            type="text" 
                            name='lastName' 
                            onChange={onChangeHandler} 
                            value={data.lastName} 
                            placeholder='Last name' 
                            className={errors.lastName ? 'error' : ''}
                            required 
                        />
                        {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                    </div>
                </div>
                <div className="input-group">
                    <input 
                        type="email" 
                        name='email' 
                        onChange={onChangeHandler} 
                        value={data.email} 
                        placeholder='Email address' 
                        className={errors.email ? 'error' : ''}
                        required 
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                <div className="input-group">
                    <input 
                        type="text" 
                        name='street' 
                        onChange={onChangeHandler} 
                        value={data.street} 
                        placeholder='Street' 
                        className={errors.street ? 'error' : ''}
                        required 
                    />
                    {errors.street && <span className="error-message">{errors.street}</span>}
                </div>
                <div className="multi-field">
                    <div className="input-group">
                        <input 
                            type="text" 
                            name='city' 
                            onChange={onChangeHandler} 
                            value={data.city} 
                            placeholder='City' 
                            className={errors.city ? 'error' : ''}
                            required 
                        />
                        {errors.city && <span className="error-message">{errors.city}</span>}
                    </div>
                    <div className="input-group">
                        <input 
                            type="text" 
                            name='state' 
                            onChange={onChangeHandler} 
                            value={data.state} 
                            placeholder='State' 
                            className={errors.state ? 'error' : ''}
                            required 
                        />
                        {errors.state && <span className="error-message">{errors.state}</span>}
                    </div>
                </div>
                <div className="multi-field">
                    <div className="input-group">
                        <input 
                            type="text" 
                            name='zipcode' 
                            onChange={onChangeHandler} 
                            value={data.zipcode} 
                            placeholder='Zip code' 
                            className={errors.zipcode ? 'error' : ''}
                            required 
                        />
                        {errors.zipcode && <span className="error-message">{errors.zipcode}</span>}
                    </div>
                    <div className="input-group">
                        <input 
                            type="text" 
                            name='country' 
                            onChange={onChangeHandler} 
                            value={data.country} 
                            placeholder='Country' 
                            className={errors.country ? 'error' : ''}
                            required 
                        />
                        {errors.country && <span className="error-message">{errors.country}</span>}
                    </div>
                </div>
                <div className="input-group">
                    <input 
                        type="text" 
                        name='phone' 
                        onChange={onChangeHandler} 
                        value={data.phone} 
                        placeholder='Phone' 
                        className={errors.phone ? 'error' : ''}
                        required 
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
            </div>
            <div className="place-order-right">
                <div className="cart-total">
                    <h2>Cart Totals</h2>
                    <div>
                        <div className="cart-total-details"><p>Subtotal</p><p>${getTotalCartAmount()}</p></div>
                        <hr />
                        <div className="cart-total-details"><p>Delivery Fee</p><p>${getTotalCartAmount() === 0 ? 0 : 5}</p></div>
                        <hr />
                        <div className="cart-total-details"><b>Total</b><b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 5}</b></div>
                    </div>
                </div>
                <button className='place-order-submit' type='submit' disabled={loading}>
                    {loading ? 'Processing...' : 'Proceed To Payment'}
                </button>
            </div>
        </form>
    )
}

export default PlaceOrder
