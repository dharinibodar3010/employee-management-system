EMPLOYEE MANAGEMENT SYSTEM - SETUP

1. Extract this ZIP.
2. Open the extracted folder in VS Code.
3. Open Terminal in VS Code and run:
   npm install

4. Open TWO terminals.

Terminal 1 - start the API:
   npm run server

Terminal 2 - start React:
   npm run dev

5. Open the localhost URL shown by Vite (usually http://localhost:5173).

ADMIN DEMO LOGIN
Email: admin@ems.com
Password: admin123

FEATURES
- Admin login/logout (demo frontend-only login)
- Responsive dashboard with live API totals and charts
- Employee create, list, search, filter, view, edit, delete
- Task create, assign, list, edit, delete, status update
- JSON Server REST API on http://localhost:5000
- Data stored in db.json

IMPORTANT
- Keep both terminals running while using the app.
- Data is saved in db.json by JSON Server.
- This is a learning/demo project. Login is not secure production authentication.
- If you already have an employee-management-system folder, back it up before replacing it.
