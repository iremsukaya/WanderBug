# Travel Itinerary & Expense Planner API Documentation

This documentation outlines the business logic and Firebase data schemas utilized in the application to support collaborative trip planning and expense management.

## State Management

The application heavily utilizes React Context for global state management.

### `TripContext`
Manages real-time data sync with Firestore.
* **`trips`**: Array of trip objects that the current user has access to.
* **`activeTrip`**: The currently focused trip details.
* **`itinerary`**: Derived real-time state for `activeTrip` schedule, sorted chronologically.
* **`expenses`**: Derived real-time state for `activeTrip` expenditures.
* **`addTrip(data)`**: Creates a new trip document.
* **`addItineraryItem(data)`**: Appends a schedule to the `activeTrip` inner collection.
* **`updateItineraryItem(id, updates)`**: Updates existing items (used extensively for Drag & Drop state management).

## Firebase Collections Schema

### `trips` Collection
Stores top-level metadata for a trip.
```json
{
  "id": "trip_doc_id",
  "title": "Summer in Paris",
  "destination": "Paris, France",
  "startDate": "2026-06-15",
  "endDate": "2026-06-20",
  "createdBy": "user@example.com",
  "members": ["user@example.com", "collab@example.com"]
}
```

### `trips/{id}/itinerary` Subcollection
Stores individual activities.
```json
{
  "title": "Visit Louvre",
  "description": "Art museum tour",
  "date": "2026-06-16",
  "time": "10:00",
  "order": 1
}
```

### `trips/{id}/expenses` Subcollection
Stores individual expenses.
```json
{
  "title": "Hotel Reservation",
  "amount": 500,
  "category": "Accommodation",
  "currency": "EUR"
}
```

## Security & Rules (Mock Concept)
To secure this properly, Firestore security rules should be configured allowing read/write on a trip only if the `request.auth.token.email` exists within the `resource.data.members` array. Administrators bypass these checks.

## Business Logic Handlers
`src/utils/calculations.js` handles:
* `calculateTotalSpent(expenses, rates)`: Returns standardized summation.
* `hasCollision(itemA, itemB)`: Simple logic used dynamically during scheduling to flag conflicts.
