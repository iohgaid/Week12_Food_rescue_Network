import { useState } from "react";
import { foodListings, isListingClosingSoon } from "./data/foodListings.js";
import FoodListingList from "./components/FoodListingList.jsx";
import ClaimForm from "./components/ClaimForm.jsx";
import ClaimsList from "./components/ClaimsList.jsx";

/*
 * App.jsx — header, stats and footer are done.
 *
 * The listings are in state below. Something has to turn them into the
 * grid of cards — that component is in src/components/. Bring it in,
 * give it what it needs, then drop the placeholder box.
 *
 * Build order: card, list, then here.
 *
 * Week 12: App also owns `claims`. FoodListings is the read-only catalog;
 * claims are what collectors have reserved against it. Everything a
 * listing "has left" is derived from the two arrays together — nothing
 * about a listing itself is ever edited.
 */
function App() {
  const [listings] = useState(foodListings);
  const [claims, setClaims] = useState([]);

  const totalPortions = listings.reduce(
    (runningTotal, listing) => runningTotal + listing.portions,
    0
  );
  const closingSoonCount = listings.filter(isListingClosingSoon).length;

  // Derived: portions claimed against each listing, keyed by listing id.
  // Recalculated from `claims` on every render — no separate state to
  // keep in sync.
  const claimedByListingId = claims.reduce((totals, claim) => {
    totals[claim.listingId] = (totals[claim.listingId] || 0) + claim.portions;
    return totals;
  }, {});

  const totalPortionsClaimed = claims.reduce(
    (runningTotal, claim) => runningTotal + claim.portions,
    0
  );

  function handleAddClaim(claim) {
    setClaims((previousClaims) => [...previousClaims, claim]);
  }

  function handleReleaseClaim(claimId) {
    setClaims((previousClaims) =>
      previousClaims.filter((claim) => claim.id !== claimId)
    );
  }

  return (
    <div className="board">
      <header className="board-header">
        <p className="board-eyebrow">Community Food Board</p>

        <h1 className="board-title">Food Rescue Network</h1>

        <p className="board-subtitle">
          Good food gets thrown away every day while neighbours go without.
          Bakeries, grocers, caterers and restaurants post their surplus here;
          volunteer collectors pick it up and get it to people who need it —
          before the pickup window closes.
        </p>

        <div className="board-stats">
          <div className="stat">
            <span className="stat-value">{listings.length}</span>
            <span className="stat-label">Listings available</span>
          </div>
          <div className="stat">
            <span className="stat-value">{totalPortions}</span>
            <span className="stat-label">Portions being rescued</span>
          </div>
          <div className="stat">
            <span className="stat-value">{closingSoonCount}</span>
            <span className="stat-label">Closing within 2 hours</span>
          </div>
          <div className="stat">
            <span className="stat-value">{totalPortionsClaimed}</span>
            <span className="stat-label">Portions claimed</span>
          </div>
        </div>
      </header>

      <section className="claims-section">
        <ClaimForm
          listings={listings}
          claimedByListingId={claimedByListingId}
          onAddClaim={handleAddClaim}
        />
        <ClaimsList
          listings={listings}
          claims={claims}
          onReleaseClaim={handleReleaseClaim}
        />
      </section>

      <FoodListingList
        listings={listings}
        claimedByListingId={claimedByListingId}
      />

      <footer className="board-footer">
        Food Rescue Network is a classroom prototype. All providers, pickup
        locations and listings on this board are fictional — please do not
        turn up anywhere expecting soup.
      </footer>
    </div>
  );
}

export default App;
