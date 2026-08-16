/*
 * FoodListingList — App hands it the whole array; it renders one card
 * per listing inside the .board-grid below.
 *
 * You need the card component in here, each card needs its own listing,
 * and React needs a stable way to tell the cards apart (the array
 * position is not it).
 *
 * Replace the placeholder box. Write this after the card.
 */
import FoodListingCard from "./FoodListingCard.jsx";

function FoodListingList({ listings, claimedByListingId }) {
  return (
    <div className="board-grid">
      {listings.map((listing) => (
        <FoodListingCard
          key={listing.id}
          listing={listing}
          claimedPortions={claimedByListingId[listing.id] || 0}
        />
      ))}
    </div>
  );
}

export default FoodListingList;

