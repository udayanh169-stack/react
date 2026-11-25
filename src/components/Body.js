import RestaurantCard from './rescard.js';
import { useState, useEffect } from 'react';
import Shimmer from './Shimmer.js';

const Body = () => {

  const [filteredRes, setFilteredRes] = useState([]);
  const [searchText, setSearchText] = useState("");
  const[searchResults, setSearchResults] = useState([]);
  useEffect(() => {fetchData()}, []);


  const fetchData=async()=>{
    try{
        const data=await fetch("https://indiarestros.com/api/v1/restaurants?city=coimbatore&limit=20");
        const json=await data.json();
       // setRestaurants(json.results);
        setFilteredRes(json.results);
        setSearchResults(json.results);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
  };

  return searchResults.length === 0?<Shimmer /> :   (
    <div className='body'>
      <div className='filter'>
        <div className='search'>
          <input
            type='text'
            placeholder='Search for restaurants...'
            value={searchText}
            onChange={(e) => 
              setSearchText(e.target.value)
            }     
          /><button
            className='search-btn'
            onClick={() => {
              const filteredData= filteredRes.filter((res) =>
                res.name?.toLowerCase().includes(searchText.toLowerCase())
              );
              setSearchResults(filteredData);
              //setSearchText(""); // Clear the search input after filtering
              // Handle search functionality
            }}
          >
            Search
          </button>
        </div>
        <button
          className='filter-btn'
          onClick={() => {
            const res = filteredRes.filter((restaurant) => restaurant.rating_external?.value > 4);
            setSearchResults(res);
          }}
        >
          Top Rated
        </button>
      </div>
      <div className='res-container'>
        {searchResults?.map((restaurant) => (
          <RestaurantCard key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;