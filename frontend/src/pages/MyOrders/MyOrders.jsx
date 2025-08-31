import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import axios from 'axios'
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';

const MyOrders = () => {
  
  const [data,setData] =  useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const {url,token} = useContext(StoreContext);

  const fetchOrders = async () => {
    const response = await axios.post(url+"/api/order/userorders",{},{headers:{token}});
    setData(response.data.data)
  }

  const trackOrder = (order) => {
    setSelectedOrder(selectedOrder === order._id ? null : order._id);
  }

  useEffect(()=>{
    if (token) {
      fetchOrders();
    }
  },[token])

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {data.length === 0 ? (
          <div className="no-orders">
            <img src={assets.parcel_icon} alt="" />
            <h3>No Orders Yet</h3>
            <p>You haven't placed any orders yet. Start exploring our menu and place your first order!</p>
          </div>
        ) : (
          data.map((order,index)=>{
          return (
            <div key={index} className='my-orders-order'>
                <div className="order-header">
                    <img src={assets.parcel_icon} alt="" />
                    <div className="order-header-info">
                        <h3>Order #{order._id.slice(-6).toUpperCase()}</h3>
                        <div className="order-status">
                            <span></span>
                            <b>{order.status}</b>
                        </div>
                    </div>
                </div>
                
                <div className="order-details-grid">
                    <div className="order-detail-item">
                        <h4>Total Amount</h4>
                        <p className="amount">Rs. {order.amount}.00</p>
                    </div>
                    <div className="order-detail-item">
                        <h4>Items Count</h4>
                        <p>{order.items.length}</p>
                    </div>
                    <div className="order-detail-item">
                        <h4>Order Date</h4>
                        <p>{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div className="order-detail-item">
                        <h4>Items</h4>
                        <p>{order.items.map((item,index)=>{
                          if (index === order.items.length-1) {
                            return item.name+" x "+item.quantity
                          }
                          else{
                            return item.name+" x "+item.quantity+", "
                          }
                        })}</p>
                    </div>
                </div>
                
                <button 
                    onClick={() => trackOrder(order)} 
                    className={`track-order-btn ${selectedOrder === order._id ? 'tracking-active' : ''}`}
                >
                    {selectedOrder === order._id ? 'Hide Details' : 'Track Order'}
                </button>
                
                {/* Order Tracking Details */}
                {selectedOrder === order._id && (
                  <div className="order-tracking-details">
                    <div className="tracking-header">
                      <h4>Order Tracking Details</h4>
                      <p className="order-date">Order Date: {new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    
                    <div className="tracking-timeline">
                      <div className={`timeline-item ${order.status === 'Food Processing' ? 'active' : 'completed'}`}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                          <h5>Order Placed</h5>
                          <p>Your order has been received and is being processed</p>
                        </div>
                      </div>
                      
                      <div className={`timeline-item ${order.status === 'Out for delivery' ? 'active' : order.status === 'Delivered' ? 'completed' : ''}`}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                          <h5>Out for Delivery</h5>
                          <p>Your order is on its way to you</p>
                        </div>
                      </div>
                      
                      <div className={`timeline-item ${order.status === 'Delivered' ? 'active' : ''}`}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                          <h5>Delivered</h5>
                          <p>Your order has been delivered successfully</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="order-details">
                      <div className="detail-section">
                        <h5>Delivery Address</h5>
                        <p>{order.address?.street}, {order.address?.city}</p>
                        <p>{order.address?.state}, {order.address?.country} {order.address?.zipcode}</p>
                        <p>Phone: {order.address?.phone}</p>
                      </div>
                      
                      <div className="detail-section">
                        <h5>Order Items</h5>
                        <div className="order-items-list">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="order-item-detail">
                              <span>{item.name}</span>
                              <span>Qty: {item.quantity}</span>
                              <span>Rs. {item.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
            </div>
          )
        })
        )}
      </div>
    </div>
  )
}

export default MyOrders
