import React, { useContext } from 'react'
import './FoodDisplay.css'
import FoodItem from '../FoodItem/FoodItem'
import { StoreContext } from '../../Context/StoreContext'

const FoodDisplay = ({category}) => {

  const {food_list, loading, error} = useContext(StoreContext);

  const filteredFood = food_list.filter(item => 
    category === "All" || category === item.category
  );

  if (loading) {
    return (
      <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
        <div className='food-display-loading'>
          <div className="loading-spinner"></div>
          <p>Loading delicious food...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
        <div className='food-display-error'>
          <p>😔 {error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  if (filteredFood.length === 0) {
    return (
      <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
        <div className='food-display-empty'>
          <p>No {category === "All" ? "" : category} items available at the moment.</p>
          <p>Please check back later!</p>
        </div>
      </div>
    );
  }

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className='food-display-list'>
        {filteredFood.map((item)=>{
          return <FoodItem key={item._id} image={item.image} name={item.name} desc={item.description} price={item.price} id={item._id}/>
        })}
      </div>
    </div>
  )
}

export default FoodDisplay
