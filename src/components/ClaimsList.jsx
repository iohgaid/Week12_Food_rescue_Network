/*
 * ClaimsList ("My claims") — shows every claim in App's state and lets
 * the collector release one. App owns the list; this component only
 * reads it and calls back up through onReleaseClaim.
 */
function ClaimsList({ listings, claims, onReleaseClaim }) {
  return (
    <div className="claims-list-wrapper">
      <h2 className="claims-list-title">My claims</h2>

      {claims.length === 0 ? (
        <p className="claims-empty">
          You haven't claimed anything yet — pick a listing and a portion
          count on the left to get started.
        </p>
      ) : (
        <ul className="claims-list">
          {claims.map((claim) => {
            const listing = listings.find(
              (listing) => String(listing.id) === claim.listingId
            );

            return (
              <li className="claim-row" key={claim.id}>
                <div className="claim-row-info">
                  <span className="claim-row-title">
                    {listing ? listing.title : "Listing no longer available"}
                  </span>
                  <span className="claim-row-meta">
                    {claim.portions} portion{claim.portions === 1 ? "" : "s"}
                    {" · "}
                    {claim.collector}
                  </span>
                </div>
                <button
                  type="button"
                  className="release-button"
                  onClick={() => onReleaseClaim(claim.id)}
                >
                  Release
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default ClaimsList;
