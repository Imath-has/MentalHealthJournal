# 🧠 Mental Health Journal API

A private and secure RESTful API for students and young adults to log their mental health patterns, journal their thoughts, and track mood trends over time.

---

## 📌 Problem Description

Students and young adults face increasing mental health challenges but often lack a **private, stigma-free space** to reflect on their emotions. Existing apps are either too complex, not private enough, or not tailored for students.

---

## 💡 Proposed Solution

A backend API that allows users to:
- Write private journal entries with mood tags
- Log daily moods with intensity levels
- View mood trends and statistics over time

---

## ✨ Features

- ✅ User registration and profile management
- ✅ Create, read, update, delete journal entries
- ✅ Tag journal entries by mood and custom tags
- ✅ Log daily mood with intensity (1–10 scale)
- ✅ View mood statistics and most frequent mood
- ✅ Filter journals by mood or tag
- ✅ Meaningful error handling and validation

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | Database |
| Mongoose | ODM for MongoDB |
| Postman | API testing |
| GitHub | Version control |

---

## 📁 Folder Structure

```
mental-health-journal/
├── config/
│   └── db.js               # MongoDB connection
├── models/
│   ├── User.js             # User schema
│   ├── Journal.js          # Journal entry schema
│   └── Mood.js             # Mood log schema
├── routes/
│   ├── userRoutes.js       # User endpoints
│   ├── journalRoutes.js    # Journal endpoints
│   └── moodRoutes.js       # Mood endpoints
├── controllers/
│   ├── userController.js   # User logic
│   ├── journalController.js# Journal logic
│   └── moodController.js   # Mood logic
├── middleware/
│   └── errorHandler.js     # Global error handler
├── .env                    # Environment variables
├── package.json
└── server.js               # Entry point
```

---

## 🔌 API Endpoints

### 👤 Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Register a new user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user profile |
| DELETE | `/api/users/:id` | Delete user |

**POST /api/users – Example Request Body:**
```json
{
  "name": "Aisha Perera",
  "email": "aisha@example.com",
  "password": "secure123",
  "age": 21,
  "bio": "2nd year IT student"
}
```

---

### 📓 Journal Entries

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/journals` | Create a journal entry |
| GET | `/api/journals/:userId` | Get all entries for a user |
| GET | `/api/journals/entry/:id` | Get a single entry |
| PUT | `/api/journals/:id` | Update an entry |
| DELETE | `/api/journals/:id` | Delete an entry |

**POST /api/journals – Example Request Body:**
```json
{
  "userId": "64b1f2c3d4e5f6a7b8c9d0e1",
  "title": "Hard day at uni",
  "content": "Had three assignments due today and I feel overwhelmed...",
  "mood": "anxious",
  "tags": ["study", "stress", "exams"],
  "isPrivate": true
}
```

**Filter by mood or tag:**
```
GET /api/journals/:userId?mood=anxious
GET /api/journals/:userId?tag=stress
```

---

### 😊 Mood Logs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/moods` | Log a mood |
| GET | `/api/moods/:userId` | Get all mood logs |
| GET | `/api/moods/stats/:userId` | Get mood statistics |
| PUT | `/api/moods/:id` | Update a mood log |
| DELETE | `/api/moods/:id` | Delete a mood log |

**POST /api/moods – Example Request Body:**
```json
{
  "userId": "64b1f2c3d4e5f6a7b8c9d0e1",
  "mood": "calm",
  "intensity": 7,
  "note": "Meditated this morning, feeling better"
}
```

**GET /api/moods/stats/:userId – Example Response:**
```json
{
  "success": true,
  "data": {
    "totalLogs": 14,
    "mostFrequentMood": "anxious",
    "averageIntensity": 6.5,
    "moodBreakdown": {
      "anxious": 6,
      "calm": 4,
      "happy": 3,
      "tired": 1
    },
    "last7DaysCount": 5
  }
}
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Postman (for testing)

### Steps

**1. Clone the repository**
```bash
git clone https://github.com/yourusername/mental-health-journal.git
cd mental-health-journal
```

**2. Install dependencies**
```bash
npm install
```

**3. Create a `.env` file in the root directory**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mental_health_journal
```

> For MongoDB Atlas, replace MONGO_URI with your Atlas connection string.

**4. Start the server**
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

**5. Test the API**
- Open Postman
- Import the provided Postman collection
- Start testing endpoints

---

## ▶️ How to Run the Project

```bash
npm run dev
```

Server will run at: `http://localhost:5000`

Base URL for all API calls: `http://localhost:5000/api`

---

## 🧪 Postman Testing

Import the Postman collection JSON file included in this repository.

Test order recommended:
1. Create a user (POST /api/users)
2. Copy the returned `_id`
3. Create a journal entry using that `_id`
4. Log a mood using that `_id`
5. Test GET, PUT, DELETE for each route

---

## 👨‍💻 Developer

- **Name:** [Your Name]
- **Module:** Web Services and Technology (IT2234)
- **Level:** 2nd Year IT
