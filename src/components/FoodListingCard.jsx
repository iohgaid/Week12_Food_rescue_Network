import { useState } from "react";
import { isListingClosingSoon } from "../data/foodListings.js";

function FoodListingCard({ listing, claimedPortions = 0 }) {
  const isClosingSoon = isListingClosingSoon(listing);
  const isFeatured = listing.featured;
  const [isOpen, setIsOpen] = useState(false);

  // Derived, not state: recalculated every render from the listing's total
  // and whatever has been claimed against it so far.
  const remainingPortions = Math.max(listing.portions - claimedPortions, 0);
  const remainingPercent = Math.round(
    (remainingPortions / listing.portions) * 100
  );

  const closingClass = isClosingSoon ? " listing-card--closing" : "";
  const featuredClass = isFeatured ? " listing-card--featured" : "";
  const cardClassName = "listing-card" + closingClass + featuredClass;

  function handleToggleDetails() {
    setIsOpen(!isOpen);
  }

  return (
    <article className={cardClassName}>
      <div className="listing-media">
        <img src={listing.imageUrl} alt={listing.title} />
        <div className="listing-media-tag">{listing.portions} portions</div>
      </div>

      <div className="listing-body">
        <h2 className="listing-title">{listing.title}</h2>
        <p className="listing-provider">{listing.provider}</p>

        <div className="badge-row">
          <span className="badge badge--category">{listing.category}</span>
          <span className="badge badge--available">{listing.status}</span>

          {isClosingSoon && (
            <span className="badge badge--closing">Closing Soon</span>
          )}
          {isFeatured && (
            <span className="badge badge--featured">Featured</span>
          )}
        </div>

        <div className="listing-meta">
          <span className="listing-meta-item">
            <span aria-hidden="true">📍</span>
            {listing.pickupNeighborhood}
          </span>
          <span className="listing-meta-item">
            <span aria-hidden="true">🍽️</span>
            Feeds about {listing.portions}
          </span>
        </div>

        <div className="portions-bar">
          <div className="portions-bar-track">
            <div
              className="portions-bar-fill"
              style={{ width: `${remainingPercent}%` }}
            />
          </div>
          <span className="portions-bar-label">
            {remainingPortions} of {listing.portions} portions left
          </span>
        </div>

        <button
          type="button"
          className="details-button"
          onClick={handleToggleDetails}
        >
          {isOpen ? "Hide pickup details" : "Show pickup details"}
        </button>

        {isOpen && (
          <div className="listing-details">
            <div className="detail-row">
              <span className="detail-label">About</span>
              <span className="detail-value">{listing.description}</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Neighbourhood</span>
              <span className="detail-value">
                {listing.pickupNeighborhood}
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Storage</span>
              <span className="detail-value">
                {listing.storageInstructions}
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Allergens</span>
              {listing.allergens.length > 0 ? (
                <div className="allergen-row">
                  {listing.allergens.map((allergen) => (
                    <span className="allergen-chip" key={allergen}>
                      {allergen}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="allergen-none">No listed allergens</span>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default FoodListingCard;
