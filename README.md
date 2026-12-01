# iTask

A React-based task management application for adding, editing, completing, filtering, and deleting todo items with browser `localStorage` persistence[cite: 1, 3, 4].

## Features

- **Add Todos:** Create new tasks using the text input field. The **Save** button remains disabled until the input exceeds 3 characters (`todo.length <= 3`).
- **Edit Todos:** Clicking the edit button populates the input field with the selected task's text and removes the existing entry from the list so it can be re-saved.
- **Delete Todos:** Remove individual tasks from the list using the delete button.
- **Mark as Completed:** Toggle task completion via checkboxes, applying a `line-through` text decoration to completed items.
- **Filter Completed Tasks:** Use the **Show Finished** checkbox to toggle the visibility of completed tasks.
- **Local Storage Persistence:** Loads saved tasks from `localStorage` under the `"todos"` key on initial render and saves updates to `localStorage`.
- **Navigation Bar:** Includes a top navigation bar displaying the **iTask** brand name along with `home` and `tasks` navigation items[cite: 1, 4].

## Dependencies & Libraries Used

Based on the source files, the project uses:

- **React** (`useState`, `useEffect`, `StrictMode`)
- **react-dom** (`createRoot`)
- **react-icons** (`FaEdit` from `react-icons/fa`, `AiFillDelete` from `react-icons/ai`)
- **uuid** (`v4 as uuidv4` for generating unique task IDs)
- **Tailwind CSS** (`@tailwind base`, `@tailwind components`, `@tailwind utilities`)[cite: 1, 2, 3]

## File Structure

```text
├── App.jsx          # Main application component containing state management, localStorage logic, and UI
├── index.css        # Tailwind CSS directives and custom body background styling
├── main.jsx         # Application entry point rendering App inside React StrictMode
└── Navbar.jsx       # Navigation bar component (imported from ./components/Navbar in App.jsx)
```[cite: 1, 2, 3, 4]
