# User Management Dashboard

A React-only application for managing users: view, add, edit, delete user data, with search and pagination. Built with Create React App + pure CSS, fetching data from a mock API or mocked locally.

---

## 🚀 Features

- Display list of users in a table  
- Add a new user via a form  
- Edit existing user details  
- Delete users  
- Search/filter users by name or email  
- Pagination to navigate through many users  
- Responsive layout  
- Client-side validation and error handling

---

## 📂 Project Structure

user-management-dashboard/
├── public/
│ └── favicon.ico
├── src/
│ ├── assets/
│ │ └── Ajakus.png
│ ├── components/
│ │ ├── UserTable.jsx
│ │ ├── UserForm.jsx
│ │ ├── SearchBar.jsx
│ │ ├── Pagination.jsx
│ │ └── Loader.jsx
│ ├── pages/
│ │ └── Dashboard.jsx
│ ├── services/
│ │ └── api.js
│ ├── styles/
│ │ ├── globals.css
│ │ └── dashboard.css
│ ├── App.jsx
│ ├── index.js
│ └── index.css
├── .gitignore
├── package.json
└── README.md

---

## 🛠 Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/satyaswarup140/user-management-dashboard.git
   cd user-management-dashboard
2. **Install dependencies**
    
    npm install

3. **Start the app**

   npm start
This will run the app locally at http://localhost:3000.

🔧 How It Works

 . Data Fetching: The app fetches user data from a mock API (either JSONPlaceholder or via locally mocked data).
 . State Management: Uses React useState and useEffect hooks to manage state such as users list, loading status, search query, current page, etc.

Components:

 . UserTable.jsx – displays the user list in a table
 . UserForm.jsx – form for adding/editing a user
 . SearchBar.jsx – input to filter/search through users
 . Pagination.jsx – controls for switching pages
 . Loader.jsx – spinner or loading text while data is being fetched
 . Styling: Pure CSS (no Tailwind or other CSS frameworks). Global styles in globals.css, page/component-specific styles in dashboard.css.

✅ Validations and Error Handling
 . Checks that required fields (name, email) are not empty
 . Validates email format (basic validation)
 . Displays a loading indicator while data is being fetched
 . Handles fetch failures (e.g. API errors) with alerts or fallback messages

📌 Assumptions
 . Since this project is for learning/demo, data changes (add/edit/delete) are not persisted to a real     backend (unless you’ve connected one)
 . For departments or other fields not provided by the API, static or dummy data is used
 . Pagination is client-side

🔍 Possible Improvements (if have more time)

 . Add sorting by table columns (e.g. name, email)
 . Improve validation (use a library like Yup or custom rules)
 . Better UI/UX design (modal dialogs for edit form, confirmation before delete)
 . Responsive tweaks (better mobile layout)
 . Persist data in a real backend or using local storage

📜 Project Status
Feature	Done	Notes
View users	✅	
Add users	✅	
Edit users	✅	
Delete users	✅	
Search/Filter	✅	Basic search by name/email
Pagination	✅	Client-side pagination

📦 Dependencies
 . React
 . (optionally) Axios or fetch for API calls
