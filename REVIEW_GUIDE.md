# TestFlow Review Guide

## Purpose

TestFlow is a beginner-friendly software test case and defect management system. It demonstrates React pages, CRUD operations, filtering, routing and a mock JSON Server database.

## Project Files

- `src/main.jsx` starts React and wraps the app with `BrowserRouter`.
- `src/App.jsx` defines all application routes.
- `src/App.css` contains the page, table, form and responsive styles.
- `src/index.css` contains basic global styles.
- `src/components/Sidebar.jsx` contains navigation and logout.
- `src/components/TestCaseForm.jsx` contains the add/edit test case popup form.
- `src/components/DefectForm.jsx` contains the add/edit defect popup form.
- `src/components/DeleteConfirmPopup.jsx` asks before deleting a test case or defect.
- `src/components/SuccessPopup.jsx` displays success messages with an OK button.
- `src/components/Sidebar.jsx` shows navigation and highlights the current page.
- `src/pages/Login.jsx` provides demo login validation.
- `src/pages/Signup.jsx` provides signup UI and password matching validation.
- `src/pages/Dashboard.jsx` reads data, calculates counts and percentages, and shows recent records.
- `src/pages/TestCases.jsx` manages test case CRUD, duplicate, search and filters.
- `src/pages/TestCaseDetails.jsx` displays and records test execution for one dynamic test case.
- `src/pages/Defects.jsx` manages defect CRUD, duplicate checks, search and filters.
- `db.json` stores test case and defect records.

## Important React Hooks

- `useState` stores changing values such as form fields, records and popup visibility.
- `useEffect` loads API data after a page is first displayed.
- `useNavigate` moves the user to another page in JavaScript.
- `useParams` reads the dynamic `id` from `/testcases/:id`.

## Props

Props pass values and functions from a parent component to a child component. For example, `TestCaseForm` receives `formData`, `setFormData`, `handleSubmit` and `closeForm` from `TestCases`.

## Axios and JSON Server

Axios sends HTTP requests to `http://localhost:5000`. JSON Server reads and changes `db.json`.

- `axios.get()` reads records.
- `axios.post()` creates records.
- `axios.put()` replaces a record during editing.
- `axios.delete()` removes a record.
- `.then()` runs when the request succeeds.
- `.catch()` runs when JSON Server is unavailable or a request fails.

## CRUD

- Create: the form submits an object using `axios.post()`.
- Read: pages call `axios.get()` and store the result with `setTestCases` or `setDefects`.
- Update: `axios.put()` sends the edited record.
- Delete: a confirmation popup asks before `axios.delete()` removes the record. A native browser alert confirms a successful delete.

## Routing

`Routes` and `Route` connect URLs to components in `src/App.jsx`. `Link` creates navigation links. `/testcases/:id` is dynamic because `:id` changes for each test case.

## Filtering

The test case page matches the lowercase search text against the test title and ID. It also compares module, status and priority values. Each record must match every active filter. The defect page searches its title and ID and compares severity and status.

## Dashboard Counts

`filter()` creates separate arrays for Passed, Failed and Pending test cases and Open and Resolved defects. `length` gives each count. The pass percentage is passed tests divided by passed plus failed tests. When no tests have run, it displays zero percent. Execution progress is passed plus failed tests divided by all test cases. The bars are regular `div` elements whose widths use those percentages. New JSON Server records are appended to the array, so reversing the array shows the most recently added items first.

## Test Execution

The test case details page lets the user enter an actual result and save the record as Passed or Failed. It checks that the actual result is not blank first. Reset to Pending clears the actual result. Each action updates the record with Axios `PUT`. A failed case displays the Report Defect button.

## Defect Reporting

Report Defect opens the defect form with the test case ID, a title based on the test case, and its expected and actual results in the editable description. The form defaults to Open. Before opening or saving a new report, the page checks whether an unresolved defect already exists for that test case. The related test case ID is a link to its dynamic details route.

## Form Validation and Duplicate Test Cases

Forms use controlled inputs stored with `useState`. Required text fields are checked after trimming spaces. Each field displays its own error and clears that error when edited. Signup uses an email input, checks that the password is at least eight characters, and checks that both passwords match. Save buttons are disabled while a request is running. Duplicate opens the add form with copied test details, Pending status, and a blank actual result; saving creates a new record without changing the original.

## Conditional Rendering

The app uses conditions such as `{showForm && <TestCaseForm />}`. Popup components appear only when their state is true. The Report Defect button appears only when a test case status is Failed.

## Popup Forms

The form components are normal React components displayed over the page by conditional rendering. The parent stores the form values and submit functions in state and passes them using props.

## 25 Possible Review Questions

1. **What is TestFlow?** It is a mock test case and defect management system.
2. **Why is React used?** It builds reusable functional components and updates the interface using state.
3. **Why is Vite used?** It provides a simple development server and build process.
4. **What is a functional component?** A JavaScript function that returns JSX.
5. **What is JSX?** JSX lets HTML-like elements be written in JavaScript.
6. **What is `useState`?** It stores a value and provides a function to update it.
7. **What is `useEffect`?** It runs code after the component displays, commonly for API requests.
8. **Why is the empty array used in `useEffect`?** It makes the request run once when the page loads.
9. **What is a prop?** Data or a function passed from a parent component to a child component.
10. **What is a key in a list?** A stable identifier that helps React display mapped items.
11. **Why does `map()` use an ID key?** It identifies each test case or defect clearly.
12. **How does filtering work?** `filter()` keeps array items that match a condition.
13. **How are dashboard counts calculated?** Separate arrays are created with `filter()`, and `length` is displayed.
14. **What is BrowserRouter?** It enables URL-based navigation in the React application.
15. **What is a dynamic route?** A route containing a changing value, such as `/testcases/:id`.
16. **How does `useParams` work?** It reads the `:id` value from the current URL.
17. **What does `useNavigate` do?** It changes pages from a JavaScript function.
18. **How does Login validate input?** It checks for empty values and compares demo credentials.
19. **What are the demo credentials?** Email `demo@testflow.com` and password `demo123`.
20. **How does signup validate passwords?** It compares Password and Confirm Password.
21. **What is JSON Server?** It provides mock REST API endpoints from `db.json`.
22. **Which port is used by JSON Server?** Port `5000`.
23. **How is a test case added?** The form calls `axios.post()` with the form data.
24. **How is a test case edited?** The form calls `axios.put()` using the selected test case ID.
25. **How is a defect linked to a test case?** The defect stores the test case ID in `testCaseId`.

## Demonstration Flow

1. Start JSON Server with `npm run api`.
2. Start React with `npm run dev`.
3. Open the login page and use `demo@testflow.com` with `demo123`.
4. Show Dashboard counts and the recent test case table.
5. Open Test Cases and demonstrate search and filters.
6. Search and filter test cases, then use Clear Filters.
7. Duplicate a test case and confirm the copy starts Pending with no actual result.
8. Open a test case, enter an actual result, and mark it Passed or Failed.
9. Reset a test to Pending and show the result being cleared.
10. From a failed test, report a defect and show its prefilled fields.
11. Open an existing unresolved test case defect and explain the duplicate check.
12. Search and filter defects, and open the related test case from its ID.
13. Logout and return to Login.
14. Refresh the app and explain that JSON Server preserves records in `db.json`.
