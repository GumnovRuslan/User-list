# User List Project

A simple user catalog web application built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.  
It demonstrates fetching users from a public API with **pagination**, **search**, and **smooth animations**.

Live demo: [https://user-list-lime-ten.vercel.app/](https://user-list-lime-ten.vercel.app/)

---

## Features

- Display list of users with basic info (name, email, avatar, company, address)  
- Search users by name  
- Pagination with smart ranges and ellipsis (`...`)  
- Smooth animations with **Framer Motion**  
- Responsive layout with **Tailwind CSS**  
- Error handling and loader for network/API requests  
- Context-based state management  

---

## Tech Stack

- **React** – UI library  
- **TypeScript** – Static typing  
- **Tailwind CSS** – Utility-first CSS framework  
- **Framer Motion** – Animations  
- **Vite** – Build tool  
- **ES-Toolkit** – Utilities for debounce, etc.  

---

## Getting Started

Follow these steps to run the project locally:

1. **Clone the repository**

```bash
git clone https://github.com/GumnovRuslan/User-list.git
cd user-list
```

2. **Install dependencies**

```bash
npm i
```

3. **Create .env file in the root folder**

```js
VITE_API_URL='https://dummyjson.com'
```

4. **Run the development server**

```bash
npm run dev
```
