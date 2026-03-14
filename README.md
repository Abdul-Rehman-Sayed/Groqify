# Groqify

A full-stack AI chat application built as a ChatGPT-style interface, powered by Meta's Llama 3.3 70B model served through Groq's inference API. The project covers the complete development cycle from a public landing page to an authenticated, persistent chat experience.

---

## Why This Was Built

The goal was to understand how modern AI chat applications work under the hood — not just calling an API and displaying text, but handling real-world concerns like user authentication, session persistence, secure token management, and a production-ready backend architecture. Every decision in this project was made to reflect how a professional application would be structured.

---

## What It Does

- Users land on a public page and can sign up or log in
- After authentication, they get access to a personal chat interface
- Messages are sent to the Llama 3.3 70B model via Groq's API and responses are streamed back with a typing animation
- Every conversation is saved to a database, organized into threads by session
- Users can switch between past conversations, start new chats, and delete threads
- A settings modal allows users to update their display name, which persists to the database

---

## Technical Stack

**Frontend**
- React 18 with functional components and hooks
- React Router for client-side navigation and protected routes
- Context API for global state management across components
- ReactMarkdown with rehype-highlight for rendering AI responses with syntax-highlighted code blocks
- Vite as the build tool

**Backend**
- Node.js with Express
- MongoDB with Mongoose for data modeling and persistence
- JWT authentication with tokens stored in HTTP-only cookies
- RESTful API structure with clearly separated route, middleware, and model layers

---

## Key Learning Outcomes

Working through this project required understanding several concepts that are common in professional development but rarely covered in tutorials: how HTTP-only cookies differ from localStorage in a security context, how Express middleware chains work and how to use them for cross-cutting concerns like validation and error handling, how JWTs are structured and verified, how MongoDB document relationships work for storing nested message history, and how React Context avoids prop drilling in a multi-component application.
