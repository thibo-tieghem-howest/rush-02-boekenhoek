import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'boekenhoek-theme'
const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)')

/**
 * Leest de bewaarde themakeuze uit localStorage.
 * @returns {'light' | 'dark' | null} null betekent: geen geldige keuze, volg het systeem.
 */
function readStoredTheme() {
  try {
    const storedTheme = localStorage.getItem(STORAGE_KEY)
    return storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : null
  } catch {
    // Opslag geblokkeerd: gedraag je alsof er geen keuze is.
    return null
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Opslag geblokkeerd: de keuze geldt dan enkel voor dit bezoek.
  }
}

// Module-level state: elk component dat useTheme() aanroept, deelt dezelfde refs.
const chosenTheme = ref(readStoredTheme())
const systemPrefersDark = ref(darkSchemeQuery.matches)

darkSchemeQuery.addEventListener('change', (event) => {
  systemPrefersDark.value = event.matches
})

// Schrijfbare computed: lezen combineert keuze en systeem, schrijven legt een keuze vast.
const isDark = computed({
  get: () => (chosenTheme.value ? chosenTheme.value === 'dark' : systemPrefersDark.value),
  set: (dark) => {
    chosenTheme.value = dark ? 'dark' : 'light'
    storeTheme(chosenTheme.value)
  },
})

watch(
  isDark,
  (dark) => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  },
  { immediate: true },
)

export function useTheme() {
  return { isDark }
}
