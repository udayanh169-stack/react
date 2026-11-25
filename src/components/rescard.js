import fallbackImage from 'url:../../public/annapoorna-sweets.jpg';

const RestaurantCard = (props) => {
  const { name: resName, cuisines: resCuisine, rating_external: resRating, photo } = props.resData;

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={photo || fallbackImage}
        alt={resName}
        
        onError={(event) => {
          if (event.currentTarget.src !== fallbackImage) {
            event.currentTarget.src = fallbackImage;
          }
        }}
      />
      <h2 className="res-name">{resName}</h2>
      <h5 className="res-cuisine">{resCuisine?.join(", ") || "Cuisines unavailable"}</h5>
      <h5 className="res-rating">{resRating?.value ?? "Not rated"}</h5>
    </div>
  );
}

export default RestaurantCard;