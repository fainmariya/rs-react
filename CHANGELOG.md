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
