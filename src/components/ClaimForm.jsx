import { useForm } from "react-hook-form";

/*
 * ClaimForm — a collector reserves portions from a listing.
 *
 * Built with React Hook Form: each field is `register`ed with its own
 * validation rules, and `handleSubmit` refuses to call `onValid` until
 * every rule passes. `watch` powers the live "you're claiming…" preview
 * below the fields.
 */
function ClaimForm({ listings, claimedByListingId, onAddClaim }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    mode: "onChange",
    defaultValues: { listingId: "", portions: 1, collector: "" },
  });

  // Live values, used only for the preview below — not for validation.
  const watchedListingId = watch("listingId");
  const watchedPortions = watch("portions");
  const watchedCollector = watch("collector");

  const selectedListing = listings.find(
    (listing) => String(listing.id) === watchedListingId
  );

  const remainingForSelected = selectedListing
    ? Math.max(
        selectedListing.portions -
          (claimedByListingId[selectedListing.id] || 0),
        0
      )
    : null;

  function onValid(data) {
    onAddClaim({
      id: crypto.randomUUID(),
      listingId: data.listingId,
      portions: Number(data.portions),
      collector: data.collector.trim(),
    });
    reset();
  }

  return (
    <form className="claim-form" onSubmit={handleSubmit(onValid)} noValidate>
      <h2 className="claim-form-title">Claim portions</h2>

      <div className="form-field">
        <label htmlFor="listingId">Listing</label>
        <select
          id="listingId"
          {...register("listingId", {
            required: "Choose a listing to claim from.",
          })}
        >
          <option value="">Choose a listing…</option>
          {listings.map((listing) => {
            const remaining = Math.max(
              listing.portions - (claimedByListingId[listing.id] || 0),
              0
            );
            return (
              <option
                key={listing.id}
                value={String(listing.id)}
                disabled={remaining <= 0}
              >
                {listing.title} — {remaining} left
              </option>
            );
          })}
        </select>
        {errors.listingId && (
          <span className="field-error">{errors.listingId.message}</span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="portions">Portions</label>
        <input
          id="portions"
          type="number"
          {...register("portions", {
            required: "Enter how many portions you're claiming.",
            valueAsNumber: true,
            min: { value: 1, message: "Claim at least 1 portion." },
            validate: (value) =>
              remainingForSelected === null ||
              value <= remainingForSelected ||
              `Only ${remainingForSelected} portion${
                remainingForSelected === 1 ? "" : "s"
              } left on that listing.`,
          })}
        />
        {errors.portions && (
          <span className="field-error">{errors.portions.message}</span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="collector">Your name</label>
        <input
          id="collector"
          type="text"
          placeholder="Who's picking this up?"
          {...register("collector", {
            required: "Tell the provider who's collecting.",
          })}
        />
        {errors.collector && (
          <span className="field-error">{errors.collector.message}</span>
        )}
      </div>

      {selectedListing && watchedPortions > 0 && (
        <p className="claim-summary">
          {watchedCollector ? `${watchedCollector} is` : "You're"} claiming{" "}
          {watchedPortions} portion{watchedPortions === 1 ? "" : "s"} from{" "}
          {selectedListing.provider}.
        </p>
      )}

      <button
        type="submit"
        className="claim-submit"
        disabled={!isValid || isSubmitting}
      >
        Claim portions
      </button>
    </form>
  );
}

export default ClaimForm;
