# Nexus Capital

Nexus Capital is a financial dashboard application built to manage investment portfolios and monitor currency fluctuations. The system provides real-time asset tracking and dynamic conversion between United States Dollars (USD) and Costa Rican Colones (CRC).

## Features

- Portfolio Management: Track multiple assets with real-time price updates.
- Currency Toggle: Instant conversion of total balance between USD and CRC using synchronized exchange rates.
- Privacy Mode: Toggle sensitive financial data visibility.
- Activity Logs: Integrated terminal for monitoring system events and transaction history.
- Technical Indicators: Real-time monitoring of network latency and gas prices.

## Tech Stack

- Framework: React 18
- Language: TypeScript
- Bundler: Vite
- Styling: Tailwind CSS
- Icons: Lucide React
- Routing: React Router Dom

## Installation

Follow these steps to set up the project locally:

1. Clone the repository:
   git clone https://github.com/crisantwmo/nexus-capital.git

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev

## Project Structure

The project follows a modular architecture for better maintainability:

- /src/context: Global state management for assets and currency logic.
- /src/layouts: Shared UI wrappers and navigation structures.
- /src/pages: Main application views (Dashboard, Login).
- /src/services: API interaction and data fetching logic.
- /src/components: Reusable UI elements.
- /src/utils: Helper functions for currency formatting and calculations.

## License

Distributed under the MIT License.