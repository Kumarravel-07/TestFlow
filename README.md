# TestFlow

TestFlow is a beginner-friendly test case and defect management demonstration built with React, Vite, Axios and JSON Server.

## Run the application

Open two terminals in the project folder.

Terminal 1 - start the mock API on port 5000:

```powershell
npm run api
```

Terminal 2 - start the React app:

```powershell
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`). Keep both terminal processes running while using the app. If a port is already in use, close the older server terminal before starting it again.

## Demo login

- Email: `demo@testflow.com`
- Password: `demo123`

The login is only a demonstration; signup does not save credentials.

## Verify the project

```powershell
npm run build
npm run lint
```

See [REVIEW_GUIDE.md](./REVIEW_GUIDE.md) for a simple walkthrough of the files, features and review questions.
