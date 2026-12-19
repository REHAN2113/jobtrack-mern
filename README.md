# JobTrack – Job Application Tracker

JobTrack is a full-stack job application tracking web application built using the MERN stack. It helps users manage and track their job applications in one place.

The application allows users to add new job applications, view saved applications, update their details and delete applications. It also provides a dashboard to track application statistics.

## Features

- **Add Applications:** Save company name, job role, application date, status and other application details.
- **View Applications:** Display all saved job applications.
- **Update Applications:** Edit existing application details.
- **Delete Applications:** Remove applications that are no longer needed.
- **Dashboard:** View application statistics and status counts.
- **Form Validation:** Validate required fields before submission.
- **Error Handling:** Display appropriate messages when operations fail.
- **Database Integration:** Store application data in MongoDB.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios

**Backend**
- Node.js
- Express.js
- Mongoose
- REST APIs

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Code0 VS Code Extension
- Git and GitHub
- Postman
- MongoDB Compass

## Application Architecture

JobTrack follows a simple client-server architecture.

```text
JobTrack
│
├── client/
│   └── React Frontend
│       ├── Components
│       ├── Pages
│       ├── Services
│       └── CSS Files
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── JobApplication.js
│   ├── routes/
│   │   └── Routes.js
│   ├── server.js
│   └── .env
│
└── README.md
```

The React frontend communicates with the Express backend through REST APIs. The backend uses Mongoose to interact with MongoDB and perform database operations.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications/` | Get all applications |
| POST | `/api/applications/` | Add a new application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/REHAN2113/jobtrack-mern.git
cd jobtrack-mern
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB connection string.

Start the backend:

```bash
npm start
```

If your server uses a different development script, use the corresponding script from `server/package.json`.

### 3. Setup the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

### 4. Open the Application

Open the local URL displayed by Vite in your terminal, usually:

```text
http://localhost:5173
```

Make sure the backend is running before using the application.

## Testing

The major application workflows were manually tested, including:

- Adding job applications.
- Viewing saved applications.
- Updating application details.
- Deleting applications.
- Checking dashboard counts after data changes.
- Testing required form fields.
- Refreshing the application to verify data persistence.
- Verifying database records using MongoDB.

## AI Development Experience – Code0

Code0, a VS Code AI development extension, was used during the development process to assist with understanding, implementing and improving the application.

The following are five development activities where Code0 assisted:

### 1. Backend API Development
- **Code0 assistance:** Helped with suggestions for creating Express API routes and CRUD operations.
- **Independent verification:** Reviewed the API logic and tested the endpoints.
- **Outcome:** Successfully implemented Create, Read, Update and Delete operations.

### 2. React Component Development
- **Code0 assistance:** Suggested React component structures and frontend implementation approaches.
- **Independent verification:** Reviewed the component logic and tested the UI.
- **Outcome:** Developed the frontend components for managing job applications.

### 3. Frontend and Backend Integration
- **Code0 assistance:** Assisted with suggestions for connecting React components to backend APIs.
- **Independent verification:** Tested API requests and verified that data was correctly displayed and updated.
- **Outcome:** Successfully connected the frontend with the backend.

### 4. Debugging and Error Handling
- **Code0 assistance:** Helped investigate frontend-backend communication issues and possible solutions.
- **Independent verification:** Checked browser console errors, API responses and backend configuration.
- **Outcome:** Resolved integration issues and improved application error handling.

### 5. Testing and Code Improvements
- **Code0 assistance:** Provided suggestions for reviewing application functionality and improving code structure.
- **Independent verification:** Manually tested the main workflows and checked database operations.
- **Outcome:** Verified that the main application features were working correctly.

Code0 was used as a development assistant. Its suggestions were reviewed, understood and tested before being implemented.

## Known Limitations

- The current version does not include user registration or login.
- Application records are shared because user-specific authentication and data separation have not been implemented.

## Future Improvements

- User authentication and authorization.
- Separate application records for each user.
- Search, filtering and sorting.
- Application reminders and notifications.
- Improved analytics and reporting.

## Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Add Application
![Add Application](./screenshots/add-application.png)

### Edit Application
![Edit Application](./screenshots/edit-application.png)

### Application List
![Application List](./screenshots/application-list.png)

## Project Links

- **GitHub Repository:** https://github.com/REHAN2113/jobtrack-mern
- **Live Demo:** To be added after deployment.

## Author

**Rehan Bagwan**

MCA Student | MERN Stack Developer | Java Developer

GitHub: https://github.com/REHAN2113
