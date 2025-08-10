# Quackoloc - Web

A modern web application built with **Vue 3**, **TypeScript**, and **Vite**, designed to provide a smooth, efficient,
and scalable experience for managing shared living arrangements.

## Technologies

* **Vue 3** with Composition API
* **TypeScript**
* **Vite** for lightning-fast builds
* **Tailwind CSS** with **DaisyUI** for styling
* **Pinia** for state management
* **Vue Router** for navigation
* **Vue I18n** for internationalization
* **Vitest** for unit testing
* **ESLint** + **Prettier** for code quality and formatting

---

## Requirements

* Node.js (version specified in `.nvmrc`)
* npm or yarn

---

## Installation

1. Use the correct version of Node.js

    ```bash
    nvm use
    ```

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables:

   ```bash
   cp .env.example .env
   ```

---

## Development

* Start local development:

  ```bash
  npm run dev
  ```

* Start for mobile development:

  ```bash
  npm run dev:mobile
  ```

---

## Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch
```

---

## Linting & Formatting

```bash
# Check for lint errors
npm run lint:check

# Automatically fix lint errors
npm run lint:fix

# Format code
npm run format:fix

# Check formatting
npm run format:check
```

---

## Project Structure

```
src/
├── assets/             # Static files (images, fonts, icons, etc.)
├── components/         # Reusable UI components used across features/pages
├── composables/        # Reusable Composition API functions and logic
├── config/             # Application-wide configuration files and constants
├── enums/              # TypeScript enums for constants and codes
├── features/           # Application features (self-contained modules)
│   ├── auth/           # Authentication feature module
│   │   ├── adapters/   # Adapters for external APIs or integrations
│   │   ├── components/ # Feature-specific UI components
│   │   ├── enums/      # Feature enums
│   │   ├── dtos/       # Data Transfer Objects for request/response validation
│   │   ├── gateways/   # Service layers or API gateways for this feature
│   │   └── stores/     # Pinia or Vuex stores for managing feature state
│   └── ...
├── pages/              # Page-level components mapped to routes
├── routers/            # Vue Router route definitions and guards
├── types/              # Global TypeScript type definitions and interfaces
└── utils/              # General-purpose utility functions/helpers
```

---

## Contributing

1. Create a feature branch:

   ```bash
   git checkout -b feature/QUAC-jira-ticket-number # e.g. feature/QUAC-51
   ```

2. Commit your changes:

   ```bash
   git commit -m "feat(scope): [QUAC-jira-ticket-number] add new feature"
   ```

3. Push to the remote repository:

   ```bash
   git push origin feature/your-feature-name
   ```

4. Open a Pull Request
