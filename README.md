# AI Fitness Buddy

Welcome to AI Fitness Buddy, your personal AI-powered fitness assistant! This application generates personalized workout and diet plans based on your individual profile and fitness goals.

## ✨ Features

- **Personalized Profiles**: Enter your details like age, weight, height, and fitness goals.
- **AI-Generated Workout Plans**: Get a full 7-day workout schedule tailored to your fitness level and preferred location (Home, Gym, or Outdoor).
- **AI-Generated Diet Plans**: Receive a daily meal plan that aligns with your dietary preferences (e.g., Vegetarian, Vegan, Keto).
- **Visual Representations**: Each exercise and meal item is accompanied by an AI-generated image to give you a visual idea.
- **AI Tips & Motivation**: Get daily tips and motivational messages from your AI coach to keep you on track.
- **Text-to-Speech**: Have your workout and diet plans read out loud to you.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with [ShadCN UI](https://ui.shadcn.com/) components
- **AI/Generative**: [Google's Gemini model](https://deepmind.google/technologies/gemini/) via [Genkit](https://firebase.google.com/docs/genkit)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 🚀 Getting Started

This is a Next.js project. To get started with development:

1.  **Install Dependencies**:
    Make sure you have Node.js and npm installed. Then, run the following command in the project root:
    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    To start the local development server, run:
    ```bash
    npm run dev
    ```

3.  **Open the App**:
    Open [http://localhost:9002](http://localhost:9002) in your browser to see the application in action.

## 📂 Project Structure

- `src/app/`: Contains the main application pages and routing logic.
- `src/components/`: Reusable React components, including UI elements and forms.
- `src/ai/`: Holds the Genkit flows for interacting with the AI models.
- `src/lib/`: Utility functions and shared libraries.
- `public/`: Static assets.
# AI-Fitness-Buddy
