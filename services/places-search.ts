/**
 * Nearo Places / search integration boundary.
 * Wire Google Places, Mapbox, or custom search here — keep UI unaware of vendor details.
 */

export type PlacesSearchInput = {
  /** Raw query from the discover search field */
  query: string;
  /** Active discover category filter */
  categoryId: string;
};

const MIN_QUERY_LEN = 2;

/**
 * Prepare a search for execution (debounced caller should invoke this).
 * Today: no network. Later: build request, attach session token, dedupe, etc.
 */
export function preparePlacesSearchRequest(input: PlacesSearchInput): void {
  const q = input.query.trim();
  if (q.length < MIN_QUERY_LEN) {
    return;
  }
  // Future: combine `q` + `input.categoryId` for Places session, type filters, and region bias.
}
