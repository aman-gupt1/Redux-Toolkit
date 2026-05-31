# Redux Toolkit Counter App

A simple and responsive Counter Application built with React, Redux Toolkit, React Redux, and Tailwind CSS.

The primary purpose of this project was to learn Redux Toolkit fundamentals, understand the Redux state management workflow, and gain hands-on experience with global state management in React applications.

---

## 🚀 Features

* Increment Counter
* Decrement Counter
* Reset Counter
* Increment Counter by Custom Value
* Responsive UI with Tailwind CSS
* Global State Management using Redux Toolkit
* Clean and Modular Project Structure

---

## 🎯 Project Focus

This project was created as a learning project to understand how Redux Toolkit works in real-world React applications.

### Key Learning Objectives

* Setting up Redux Toolkit in a React project
* Creating and configuring a Redux Store
* Understanding `createSlice()`
* Managing global application state
* Dispatching actions using `useDispatch()`
* Accessing state using `useSelector()`
* Working with action payloads
* Understanding Redux data flow
* Organizing Redux files using feature-based architecture

### Redux Flow Implemented

```text
User Interaction
       ↓
dispatch(action)
       ↓
Reducer (Slice)
       ↓
Redux Store Updates
       ↓
useSelector()
       ↓
Component Re-renders
       ↓
Updated UI
```

### What I Learned

Through this project, I gained a practical understanding of Redux Toolkit and how it simplifies state management compared to traditional Redux.

I learned how:

* Actions trigger state updates
* Reducers handle state changes
* The Redux Store maintains application state
* Components communicate with the store
* Redux Toolkit reduces boilerplate code

The main goal was not only to build a counter application but also to build a strong foundation for larger applications such as Todo Apps, E-commerce Platforms, Dashboards, and other React applications that require centralized state management.

---

## 🛠️ Tech Stack

* React.js
* Redux Toolkit
* React Redux
* Tailwind CSS
* Vite

---

## 📂 Project Structure

```text
src/
│
├── app/
│   └── store.js
│
├── features/
│   └── counter/
│       └── counterSlice.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 📖 Redux Toolkit Concepts Used

### configureStore()

Used to create and configure the Redux Store.

### createSlice()

Used to create reducers and actions automatically.

### useSelector()

Used to access state from the Redux Store.

### useDispatch()

Used to dispatch actions to update the state.

### Action Payloads

Used to increment the counter by a custom amount entered by the user.

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/redux-toolkit-counter-app.git
```

Navigate to the project directory:

```bash
cd redux-toolkit-counter-app
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## 📸 Screenshot

Add your project screenshot here.

Example:

```md
![Redux Toolkit Counter App](./screenshots/app.png)
```

---

## 🔥 Future Improvements

* Async API Calls using `createAsyncThunk`
* RTK Query Integration
* Dark Mode Support
* Redux DevTools Exploration
* Local Storage Persistence
* Multiple Redux Slices
* Unit Testing

---

## 👨‍💻 Author

**Aman Gupta**

B.Tech Computer Science Engineering (2026)

Aspiring Software Developer

* Strong interest in Frontend Development
* Learning React Ecosystem
* Exploring Redux Toolkit and State Management

---

## ⭐ Support

If you found this project helpful, consider giving it a star on GitHub.

It motivates me to continue learning and building more projects.
