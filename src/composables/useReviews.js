import { computed, ref } from 'vue'
import reviewsData from '../assets/reviews.json'

// Waarde van de filterchip die alle genres toont.
export const ALL_GENRES = 'Alle'

// Een diepe kopie: reviews.json zelf wordt nooit gewijzigd (projectregel).
const reviews = ref(structuredClone(reviewsData))

const genres = computed(() => [...new Set(reviews.value.map((review) => review.genre))])

// Boeken komen uit de originele data: dat is "de lijst" waaruit gekozen mag worden.
const bookGenres = new Map(reviewsData.map((review) => [review.book, review.genre]))
const books = [...bookGenres.keys()].sort((a, b) => a.localeCompare(b, 'nl'))

const averageRating = computed(() => {
  if (reviews.value.length === 0) return 0
  const total = reviews.value.reduce((sum, review) => sum + review.rating, 0)
  return total / reviews.value.length
})

/** Datum van vandaag als "YYYY-MM-DD" in lokale tijd (zelfde formaat als reviews.json). */
function todayAsIsoDate() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/**
 * Voegt een gevalideerde review toe. Genre en datum worden afgeleid, niet ingevuld.
 * @param {{ author: string, book: string, rating: number, review: string }} input
 */
function addReview(input) {
  const highestId = Math.max(0, ...reviews.value.map((review) => review.id))
  reviews.value.push({
    id: highestId + 1,
    author: input.author,
    book: input.book,
    genre: bookGenres.get(input.book),
    rating: input.rating,
    review: input.review,
    date: todayAsIsoDate(),
  })
}

export function useReviews() {
  return { reviews, genres, books, averageRating, addReview }
}
