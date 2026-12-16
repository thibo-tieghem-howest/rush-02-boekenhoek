<script setup>
// Figma "Illustration/Bookshelf". Maten en kleurtokens komen 1-op-1 uit de Figma-component.
// Inline SVG (i.p.v. <img src="boeken.svg">) zodat de fills CSS-variabelen kunnen gebruiken
// en de illustratie mee wisselt met dark mode.
const books = [
  { x: 60, y: 116, width: 60, height: 299, color: 'teal', stripe: 'light' },
  { x: 122, y: 166, width: 74, height: 249, color: 'navy', stripe: 'dark' },
  { x: 184, y: 216, width: 62, height: 199, color: 'orange', stripe: 'light' },
  { x: 246, y: 136, width: 60, height: 279, color: 'red', stripe: 'light' },
  { x: 308, y: 186, width: 74, height: 229, color: 'teal', stripe: 'light' },
  { x: 370, y: 246, width: 70, height: 169, color: 'navy', stripe: 'dark' },
]

// De rugstreep staat 28 px onder de bovenkant van elk boek.
const STRIPE_OFFSET = 28
const STRIPE_HEIGHT = 9
// Afgeronde bovenhoeken: het boek loopt 6 px door onder de plank, zodat enkel boven de hoeken rond zijn.
const BOOK_RADIUS = 6
</script>

<template>
  <svg
    class="bookshelf"
    viewBox="0 0 520 440"
    width="520"
    height="440"
    aria-hidden="true"
    focusable="false"
  >
    <rect width="520" height="440" class="bookshelf__background" />
    <circle cx="400" cy="108" r="60" class="bookshelf__sun" />

    <g v-for="book in books" :key="book.x">
      <rect
        :x="book.x"
        :y="book.y"
        :width="book.width"
        :height="book.height + BOOK_RADIUS"
        :rx="BOOK_RADIUS"
        :class="`bookshelf__book--${book.color}`"
      />
      <rect
        :x="book.x"
        :y="book.y + STRIPE_OFFSET"
        :width="book.width"
        :height="STRIPE_HEIGHT"
        :class="`bookshelf__stripe--${book.stripe}`"
      />
    </g>

    <rect y="415" width="520" height="25" class="bookshelf__shelf" />
  </svg>
</template>

<style scoped>
.bookshelf {
  display: block;
  width: 100%;
  max-width: 520px;
  height: auto;
  border-radius: var(--radius-xl);
}

.bookshelf__background {
  fill: var(--color-bg-illustration);
}

.bookshelf__sun,
.bookshelf__book--orange {
  fill: var(--color-illustration-orange);
}

.bookshelf__book--teal {
  fill: var(--color-illustration-teal);
}

.bookshelf__book--navy {
  fill: var(--color-illustration-navy);
}

.bookshelf__book--red {
  fill: var(--color-illustration-red);
}

.bookshelf__stripe--light {
  fill: var(--color-bg-surface);
  fill-opacity: 0.35;
}

.bookshelf__stripe--dark {
  fill: var(--color-illustration-stripe);
}

.bookshelf__shelf {
  fill: var(--color-illustration-shelf);
}
</style>
