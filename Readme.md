Turn ideas into professional system architecture diagrams in seconds.

Architect AI is a full-stack application that leverages Google Gemini 2.5 Flash to analyze project descriptions and generate complete system architecture diagrams (Mermaid.js), recommended technology stacks, and detailed implementation notes.

(Add a screenshot of your dashboard here)

Key Features
AI-Powered Generation: Instantly converts natural language prompts (e.g., "A Netflix clone") into detailed system diagrams.

Interactive Diagrams: Renders editable Sequence and Flowchart diagrams using Mermaid.js.

Live Editor: Manually tweak and fix AI-generated diagrams with a built-in code editor.

Project History: Automatically saves all your generated architectures; access them anytime via the sidebar.

Export Ready: Download your architecture diagrams as high-quality SVGs for presentations or documentation.

Secure Auth: Complete JWT-based authentication system (Login/Register).

Modern UI: A clean, responsive interface built with React, Vite, and Tailwind CSS.

Tech Stack
Frontend:

React + Vite

Tailwind CSS (Styling)

Mermaid.js (Diagram Rendering)

Lucide React (Icons)

Axios

Backend:

Node.js & Express

MongoDB & Mongoose (Database)

Google Generative AI SDK (Gemini 2.5)

JWT (JSON Web Tokens)

Bcrypt (Password Hashing)

Installation & Setup
Follow these steps to run the project locally.

1. Clone the Repository

Bash
git clone https://github.com/yourusername/architect-ai.git
cd architect-ai
2. Setup Backend

Navigate to the backend folder and install dependencies:

Bash
cd backend
npm install
Create a .env file in the backend directory:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
Start the server:

Bash
npm run dev
# Server running on http://localhost:5000
3. Setup Frontend

Open a new terminal, navigate to the frontend folder, and install dependencies:

Bash
cd frontend
npm install
Start the frontend:

Bash
npm run dev
# App running on http://localhost:5173
How to Use
Register/Login: Create a new account to secure your data.

Describe: Enter a project idea in the text box (e.g., "A food delivery app with real-time tracking").

Generate: Click the button and watch the AI design your system.

Edit: Click the "Edit" button to fine-tune the Mermaid code if needed.

Export: Click the "Export SVG" button to save your diagram.