# 🏥 Patient Dashboard – Next.js Application

A **responsive and feature-rich patient data management dashboard** built with **Next.js, TypeScript, and Tailwind CSS**.  
This application provides a clean interface for viewing, searching, sorting, and filtering patient records.

---

## ✨ Features

- **Dual Views** – Seamlessly switch between a detailed **Table View** and a visually appealing **Card View**.  
- **Dynamic Search** – Instantly find patients by name with a **debounced search input** for optimized performance.  
- **Advanced Filtering** – Filter the patient list by one or more medical issues.  
- **Multi-field Sorting** – Sort patient data by **name** or **age** in ascending or descending order.  
- **Pagination** – Efficient navigation for large datasets.  
- **Modular Architecture** – Clean, scalable, and maintainable component-based structure.  
- **Responsive Design** – Fully functional across desktops, tablets, and mobile devices.  

---

## 🛠 Tech Stack & Libraries

- **Framework**: [Next.js 14+ (App Router)](https://nextjs.org/)  
- **Language**: TypeScript  
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)  
- **Icons**: [Lucide React](https://lucide.dev/)  
- **Linting**: ESLint  

---

## 📂 Project Structure

```
src/
├── components/
│   ├── ui/               # Generic, reusable UI components (e.g., Pagination, Tab)
│   └── dashboard/        # Dashboard-specific components (e.g., CardView, PatientTable)
├── hooks/                # Custom React hooks (e.g., useDebounce)
├── lib/                  # Utility functions and helpers (e.g., utils.ts)
├── types/                # Centralized TypeScript type definitions (index.ts)
└── app/
    ├── api/              # API routes for data fetching and filtering
    └── page.tsx          # Dashboard entry point
```

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### ✅ Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.17 or later)  
- npm, yarn, or pnpm  

### 📦 Installation & Setup

1. **Clone the repository**  
   ```bash
   git clone https://github.com/your-username/patient-dashboard-react.git
   cd patient-dashboard-react
   ```

2. **Install dependencies**  
   ```bash
   # Using npm
   npm install

   # Using yarn
   yarn install

   # Using pnpm
   pnpm install
   ```

3. **Set up environment variables**  
   Create a `.env.local` file in the project root:

   ```env
   DATABASE_URL="your_database_connection_string_here"
   ```

4. **Run the development server**  
   ```bash
   npm run dev
   ```

5. **Open the application**  
   Visit 👉 [http://localhost:3000](http://localhost:3000) in your browser.  

---

## 🏗 Architectural Decisions

This project is designed for **scalability, maintainability, and performance**.  

### 1. Component-Based Architecture
- **`components/ui`** → Generic, reusable UI (Pagination, Tab, etc.).  
- **`components/dashboard`** → Dashboard-specific components (PatientTable, CardView, etc.).  

### 2. Container vs. Presentational Components
- **Container (Pdashboard.tsx)** → Manages state, data fetching, and user interactions.  
- **Presentational Components** → Render UI only, unaware of data sources.  

### 3. Server-Side Data Logic via API Routes
- API routes handle **filtering, sorting, and pagination** on the **server**, improving:
  - 🔹 Performance (smaller payloads)  
  - 🔹 Security (no business logic exposed to client)  
  - 🔹 Scalability (backend logic isolated)  

### 4. Centralized State Management
- State managed with **React hooks** (`useState`, `useEffect`).  
- Dashboard state centralized in `Pdashboard.tsx`.  
- Avoids unnecessary complexity from Redux/Zustand.  

### 5. Performance Optimization with Debouncing
- Search input is **debounced** with `useDebounce`.  
- Reduces API calls, saves resources, and improves UX.  

---

## 📌 License
This project is licensed under the **MIT License** – free to use and modify.
