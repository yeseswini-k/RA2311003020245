# Notification System Design

## Approach
- Fetch notifications using provided API
- Authorization via Bearer Token
- Filtering by type (Event, Result, Placement)
- Pagination using limit and page
- Priority sorting:
  Placement > Result > Event

## Tech Stack
- React (Vite)
- JavaScript
- Fetch API

## Logging Middleware
- Implemented custom logger function
- Sends logs to /logs API
- Used for success and error tracking

## Notes
- No hardcoded data used
- All data fetched dynamically from API
