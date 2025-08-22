import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom';
import { assets } from '../../assets/assets';

const Cart = () => {

  const {cartItems, food_list, removeFromCart, addToCart, getTotalCartAmount, url, clearCart} = useContext(StoreContext);
  const navigate = useNavigate();

  const cartItemsList = food_list.filter(item => cartItems[item._id] > 0);

  if (cartItemsList.length === 0) {
    return (
      <div className='cart'>
        <div className="cart-empty">
          <img src={assets.basket_icon} alt="Empty cart" />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any delicious food to your cart yet.</p>
          <button onClick={() => navigate('/')} className="cart-empty-btn">
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='cart'>
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <button onClick={clearCart} className="clear-cart-btn">
          Clear Cart
        </button>
      </div>
      
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p> <p>Title</p> <p>Price</p> <p>Quantity</p> <p>Total</p> <p>Remove</p>
        </div>
        <br />
        <hr />
        {cartItemsList.map((item, index) => {
          return (
            <div key={index}>
              <div className="cart-items-title cart-items-item">
                <img src={url+"/images/"+item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <div className="cart-quantity">
                  <button 
                    onClick={() => removeFromCart(item._id)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span>{cartItems[item._id]}</span>
                  <button 
                    onClick={() => addToCart(item._id)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <p>${item.price*cartItems[item._id]}</p>
                <p className='cart-items-remove-icon' onClick={()=>removeFromCart(item._id)}>×</p>
              </div>
              <hr />
            </div>
          )
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details"><p>Subtotal</p><p>${getTotalCartAmount()}</p></div>
            <hr />
            <div className="cart-total-details"><p>Delivery Fee</p><p>${getTotalCartAmount()===0?0:5}</p></div>
            <hr />
            <div className="cart-total-details"><b>Total</b><b>${getTotalCartAmount()===0?0:getTotalCartAmount()+5}</b></div>
          </div>
          <button onClick={()=>navigate('/order')} className="checkout-btn">
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text" placeholder='promo code'/>
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
