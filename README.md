# Contact Management System

A modern, full-stack contact management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

![Contact Management System](https://img.shields.io/badge/MERN-Stack-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![React](https://img.shields.io/badge/React-18.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)

## Features

- ✅ **Create Contacts** - Add new contacts with name, email, phone, and message
- ✅ **View Contacts** - Display all contacts in an elegant, responsive interface
- ✅ **Delete Contacts** - Remove contacts with a single click
- ✅ **Form Validation** - Client-side and server-side validation
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile
- ✅ **Modern UI** - Clean, professional design with Tailwind CSS
- ✅ **MongoDB Atlas** - Cloud database storage
- ✅ **RESTful API** - Well-structured backend architecture

##  Tech Stack

### Frontend
- **React.js** - UI library
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM library

##  Project Structure
```
contact-management-app/
├── backend/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── models/
│   │   └── Contact.js         # Contact schema
│   ├── routes/
│   │   └── contacts.js        # API routes
│   ├── server.js              # Entry point
│   ├── package.json
│   └── .env                   # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContactForm.js
│   │   │   └── ContactList.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── README.md
```

##  Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/YOUR-USERNAME/contact-management-mern.git
   cd contact-management-mern
```

2. **Backend Setup**
```bash
   cd backend
   npm install
```

3. **Create `.env` file in backend folder**
```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
```

4. **Frontend Setup**
```bash
   cd frontend
   npm install
```

### Running the Application

1. **Start Backend Server**
```bash
   cd backend
   npm run dev
```
   Server runs on: `http://localhost:5000`

2. **Start Frontend (in new terminal)**
```bash
   cd frontend
   npm start
```
   Frontend runs on: `http://localhost:3000`

##  API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contacts |
| POST | `/api/contacts` | Create new contact |
| DELETE | `/api/contacts/:id` | Delete contact by ID |

##  Features Showcase

### Form Validation
- Name, email, and phone are required fields
- Email format validation
- 10-digit phone number validation
- Real-time error messages

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interface

### User Experience
- Smooth animations
- Loading states
- Success/error notifications
- Empty state handling

##  Built With

- [React](https://reactjs.org/) - Frontend library
- [Express](https://expressjs.com/) - Backend framework
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Cloud database
- [Mongoose](https://mongoosejs.com/) - MongoDB ODM
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide Icons](https://lucide.dev/) - Icon library

##  License

This project is open source and available under the [MIT License](LICENSE).

##  Acknowledgments

- Built as an interview assignment to demonstrate MERN stack proficiency
- Special thanks to the React and Express communities