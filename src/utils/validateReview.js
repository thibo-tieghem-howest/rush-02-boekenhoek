export const REVIEW_MIN_LENGTH = 10
export const REVIEW_MAX_LENGTH = 200

/**
 * Controleert een review volgens de spec "review-form". Alle tekstregels gelden op de
 * getrimde waarde. Geeft per veld een foutmelding terug, of '' als het veld geldig is.
 *
 * @param {{ author: string, book: string, rating: number | null, review: string }} values
 * @param {string[]} books De toegelaten boektitels.
 * @returns {{ author: string, book: string, rating: string, review: string }}
 */
export function validateReview(values, books) {
  const author = values.author.trim()
  const review = values.review.trim()

  let reviewError = ''
  if (review.length === 0) {
    reviewError = 'Schrijf je review.'
  } else if (review.length < REVIEW_MIN_LENGTH) {
    reviewError = `Schrijf minstens ${REVIEW_MIN_LENGTH} tekens.`
  } else if (review.length > REVIEW_MAX_LENGTH) {
    reviewError = `Schrijf maximum ${REVIEW_MAX_LENGTH} tekens.`
  }

  const isValidRating =
    Number.isInteger(values.rating) && values.rating >= 1 && values.rating <= 5

  return {
    author: author ? '' : 'Vul je naam in.',
    book: books.includes(values.book) ? '' : 'Kies een boek uit de lijst.',
    rating: isValidRating ? '' : 'Kies een score van 1 tot 5.',
    review: reviewError,
  }
}
