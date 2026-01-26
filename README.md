# Evolve AI Chatbot

**Evolve AI Chatbot** is a modern, responsive chat application powered by Google's Gemini 2.5 Flash model. It features a sleek, dark-themed UI with glassmorphism effects, typing animations, and session-aware conversations that persist across page reloads.

![Evolve AI Chatbot Interface](screenshot/image.png)
*(Note: Please add a screenshot of the application here)*

## Features

-   **Real-time AI Chat**: Interact with Google's advanced Gemini 2.5 Flash model.
-   **Session Memory**: Chat history is saved per session (stored in MongoDB), allowing for context-aware conversations.
-   **Modern UI**: Built with React and Tailwind CSS, featuring smooth animations, glassmorphism, and a responsive design.
-   **Backend Integration**: A robust Node.js/Express backend that handles API requests and manages database connections.
-   **Resilience**: Includes a splash screen and error handling (e.g., "Jammer Activated") when the backend is unreachable.

## Tech Stack

### Frontend
-   **React** (Vite)
-   **Tailwind CSS**
-   **Axios**

### Backend
-   **Node.js** & **Express**
-   **MongoDB** (Mongoose)
-   **Google GenAI SDK** (`@google/genai`)

## Prerequisites

Before you begin, ensure you have the following installed:
-   [Node.js](https://nodejs.org/) (v14 or higher)
-   [MongoDB](https://www.mongodb.com/) (Local or Atlas connection string)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd website-react
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory (if not already present) and add your environment variables:

```env
MONGODB_URL=mongodb://localhost:27017/evolve_ai
GEMINI_API_KEY=your_google_gemini_api_key
PORT=8000
```

### 3. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory and add the backend URL:

```env
VITE_BACKEND_URL=http://localhost:8000
```

## Running the Application

### Start the Backend
From the `backend` directory:

```bash
npm start
# OR for development with nodemon:
npm run dev
```
The server will start at `http://localhost:8000`.

### Start the Frontend
From the `frontend` directory:

```bash
npm run dev
```
The application will launch at `http://localhost:5173`.

## Live Demo

[https://mooncrest-heist-ai.vercel.app](https://mooncrest-heist-ai.vercel.app)

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.
