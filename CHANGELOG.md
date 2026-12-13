# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — State placement

- **Did:** Planned the component structure and state placement.
- **Options considered:** Keep search state in SearchBar or lift it up to App.
- **Decision & justification:** Chose App because I want to manage the data centrally and make adding and removing locations easier.
- **Concepts explained:** Component decomposition, lifting state up, props.
- **TODO:** Implement controlled search input and units selector.

## 2026-12-12 — Search interface and weather API

- **Did:** Created SearchBar and WeatherCard components,
  implemented controlled input and units selector,
  defined TypeScript interfaces, and implemented
  getCityCoordinates and getWeather API functions.
- **Options considered:** State placement in App
  or SearchBar (see previous entry).
- **Decision & justification:** Followed the previously
  recorded state placement decision.
- **Concepts explained:** Controlled components, props,
  event handling, TypeScript interfaces, async/await,
  query parameters, HTTP error handling, and data mapping.
- **Verification:** Formatting, lint, build, and
  smoke test passed.
- **TODO:** Connect API requests to React state
  and useEffect, implement loading and error states,
  and display weather results.

## 2026-12-12 — Effect cleanup strategy

- **Did:** Planned the cleanup strategy for API requests.
- **Options considered:** AbortController and Ignore Flag.
- **Decision & justification:** Chose AbortController
  because continuing unnecessary requests wastes resources.
- **Concepts explained:** Race conditions, effect cleanup,
  AbortController, AbortSignal.
- **TODO:** Implement request cancellation.

## 2026-12-12 — Weather API Integration

- **Did:** Implemented weather search, loading and error
  states, request cancellation, temperature conversion
  and repeated city search.
- **Options considered:** String or object for search state.
- **Decision & justification:** Used a SearchRequest object
  to store the city and selected units together and allow
  repeated searches.
- **Concepts explained:** useEffect, AbortController,
  cleanup, conditional rendering, type narrowing,
  data normalization.
- **TODO:** Implement saved locations.

## 2026-12-12 — Custom Hook Architecture

- **Did:** Planned the useWeatherSearch custom hook.
- **Options considered:** API logic only or API logic
  together with form state.
- **Decision & justification:** Chose option A because
  managing the form and fetching weather data are separate
  responsibilities.
- **Concepts explained:** Custom Hooks, separation of concerns.
- **TODO:** Extract weather search logic into a custom hook.

## 2026-12-12 — Saved Locations State Management

- **Did:** Defined the SavedLocation interface.
- **Options considered:** useState and useReducer.
- **Decision & justification:** Chose useState because
  the number of operations is small, and the upcoming
  useLocalStorage integration does not require a more
  complex architecture.
- **Concepts explained:** State management, useState,
  useReducer.
- **TODO:** Implement adding, removing and refreshing
  saved locations.

## 2026-12-13 — Saved Locations and Request Lifecycle

- **Did:** Implemented adding, removing and refreshing
  saved locations, duplicate prevention, temperature
  formatting and per-location request cancellation.
- **Concepts explained:** useRef, Map, immutability,
  filter, map, some, try/catch/finally, effect cleanup.
- **TODO:** Implement useLocalStorage, Error Boundary,
  unit tests and styling.

  ## 2026-12-13 — Local Storage Persistence

- **Did:** Implemented a reusable useLocalStorage hook
  and integrated it with saved locations.
- **Concepts explained:** Generics, lazy initialization,
  JSON serialization, tuple types, localStorage.
- **Verified:** Saved locations persist after page reload.
  Removed locations remain deleted.
- **TODO:** Error Boundary, tests, styling and deployment.

## 2026-12-13 — Error Boundary

- **Did:** Implemented a class-based Error Boundary,
  fallback UI, error logging and a test-error button.
- **Concepts explained:** Class components, lifecycle
  methods, render errors, getDerivedStateFromError,
  componentDidCatch.
- **TODO:** Unit tests, coverage, styling and deployment.

## 2026-12-13 — Testing and Coverage

- **Did:** Added 59 tests across 10 test files,
  covering components, custom hooks, API services,
  temperature conversion and Error Boundary.
- **Concepts explained:** Unit testing, mocking,
  renderHook, act, waitFor, assertions,
  request cancellation and test coverage.
- **Results:**
  - Statements: 92%
  - Branches: 79.72%
  - Functions: 95.83%
  - Lines: 94.32%
- **TODO:** Styling, deployment and Pull Request.

## 2026-12-13 — Responsive UI and Styling

- **Did:** Created a responsive Weather Dashboard
  using custom CSS and a pastel color palette.
- **Implemented:**
  - Styled search form and units selector.
  - Weather card with prominent temperature display.
  - Saved location cards with alternating colors.
  - Button hover, focus and disabled states.
  - Responsive layout for mobile devices.
- **Concepts explained:** CSS custom properties,
  Flexbox, CSS Grid, media queries and responsive design.
- **Verified:** Production build successful.
  All 59 tests passed.
- **Coverage:**
  - Statements: 92%
  - Branches: 79.72%
  - Functions: 95.83%
  - Lines: 94.32%
- **TODO:** Verify CI, deploy the application,
  create a Pull Request and submit the task.
