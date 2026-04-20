# WanderBug - Travel Itinerary & Expense Planner 🌍✈️

**MIS2006 Web Programming - Milestone 1 Prototype**

## 1. Project Overview
WanderBug is a collaborative travel itinerary and expense planning application built to simplify group travels. The objective is to seamlessly merge multi-day trip scheduling with real-time financial tracking and budget management, offering an all-in-one hub for seamless travel experiences.

## 2. Technical Stack
- **Frontend Framework:** React.js powered by Vite
- **Global State Management:** React Context API (`TripContext`, `AuthContext`)
- **Routing:** React Router v7
- **Database & Backend:** Google Firebase (Firestore for Database, Firebase Authentication)
- **UI Components & Icons:** Lucide React, React Hot Toast
- **Data Visualization & Interactions:** Recharts for budget analytic charting, `@hello-pangea/dnd` for drag-and-drop itinerary synchronization
- **Testing Environment:** Vitest, React Testing Library

## 3. Core Features Demonstrated (Milestone 1)
- **Role-Based Authentication:** Dynamic login system enforcing programmatic redirection. Users are verified and routed to discrete logical endpoints (`/admin`, `/staff`, `/user`) based on Firestore collection attributes.
- **Live Database Connectivity:** Fully realized operations reading and writing dynamically to Cloud Firestore in real-time.
- **Interactive Itinerary Module:** Easy drag-and-drop itinerary management using `@hello-pangea/dnd`.
- **Expense & Budget Dashboard:** Interactive and visual budgeting analysis supported by `recharts`.
- **Global Notifications:** Instant feedback for user actions via `react-hot-toast` to provide a responsive UI.

## 4. How to Run Locally
To set up this project locally for development and testing, follow these steps:

1. **Clone the repository:**
   ```bash
   # Clone to your local machine
   git clone <repository-url>
   ```
2. **Navigate into the directory:**
   ```bash
   cd MIS2006_web
   ```
3. **Install the dependencies:**
   ```bash
   npm install
   ```
4. **Launch the development server:**
   ```bash
   npm run dev
   ```
5. **Execute tests:**
   ```bash
   npm run test
   ```

---
*This project was created as a class assignment for MIS2006 Web Programming.*
