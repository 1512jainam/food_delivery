import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import axios from 'axios'
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';

const MyOrders = () => {
  
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const {url, token} = useContext(StoreContext);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(url+"/api/order/userorders", {}, {headers: {token}});
      if (response.data.success) {
        setData(response.data.data || []);
      } else {
        setError("Failed to fetch orders");
        toast.error("Failed to load your orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setError("Failed to connect to server");
      toast.error("Failed to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(()=>{
    if (token) {
      fetchOrders();
    }
  },[token])

  if (loading) {
    return (
      <div className='my-orders'>
        <h2>My Orders</h2>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='my-orders'>
        <h2>My Orders</h2>
        <div className="error-container">
          <p>😔 {error}</p>
          <button onClick={fetchOrders} className="retry-btn">Try Again</button>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className='my-orders'>
        <h2>My Orders</h2>
        <div className="empty-orders">
          <img src={assets.parcel_icon} alt="No orders" />
          <h3>No orders yet</h3>
          <p>You haven't placed any orders yet. Start shopping to see your order history here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {data.map((order,index)=>{
          return (
            <div key={index} className='my-orders-order'>
                <img src={assets.parcel_icon} alt="Order" />
                <p className="order-items">
                  {order.items.map((item,index)=>{
                    if (index === order.items.length-1) {
                      return item.name+" x "+item.quantity
                    }
                    else{
                      return item.name+" x "+item.quantity+", "
                    }
                  })}
                </p>
                <p className="order-amount">${order.amount}.00</p>
                <p className="order-count">Items: {order.items.length}</p>
                <p className="order-status">
                  <span className="status-dot">&#x25cf;</span> 
                  <b className={`status-${order.status.toLowerCase()}`}>{order.status}</b>
                </p>
                <button className="track-btn">Track Order</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyOrders
