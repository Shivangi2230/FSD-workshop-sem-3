# DocAlert – Document Expiry Tracker

## About the Project
DocAlert is a web-based document expiry tracker. It helps users manage important documents and keep track of their expiry dates.

It helps users know which documents are valid, expiring soon, or already expired.

## Features
- Add new documents.
- View saved documents.
- Edit document details.
- Delete documents.
- Search documents.
- Filter documents by category and status.
- View document expiry status on the dashboard.

## Technologies Used
- **Frontend:** React.js, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Deployment:** Vercel and Render
- **Version Control:** Git and GitHub

## Project Structure

```text
DocAlert/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── backend/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── server.js
    └── package.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shivangi2230/FSD-workshop-sem-3.git
```

### 2. Go to the Project Folder

```bash
cd FSD-workshop-sem-3/DocAlert
```

### 3. Start the Backend

```bash
cd backend
npm install
npm start
```

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/documents | Add a document |
| GET | /api/documents | View documents |
| PUT | /api/documents/:id | Update a document |
| DELETE | /api/documents/:id | Delete a document |

## Deployment Links

- **Frontend:** https://fsdproject-qf7vfgjtg-kasukabe-defence-group1.vercel.app/
- **Backend:** https://fsd-workshop-sem-3.onrender.com
- **GitHub:** https://github.com/Shivangi2230/FSD-workshop-sem-3

## Current Status
- Frontend and backend have been deployed.
- MongoDB Atlas connection is working.
- APIs have been tested using Postman.
- The deployed website currently has a frontend-backend connection issue showing "Failed to fetch".
- Final integration and testing are pending.

## Developed By
**Shivangi Tiwari**  
ABES Engineering College  
Department: CSE-DS  
Semester: 3rd
