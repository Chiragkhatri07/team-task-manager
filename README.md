# Team Task Manager

Hi there! 👋 Thank you for taking the time to review my technical assessment. 

This repository contains the source code for the **Team Task Manager**, a full-stack web application designed to help teams collaborate, track progress, and manage projects efficiently with role-based access control.

I built this project to demonstrate my ability to design, build, and structure a modern web application from the ground up, paying close attention to clean code, secure authentication, and a responsive user experience.

---

## 🎯 Approach & Architecture Decisions

When architecting this solution, I wanted to balance modern development practices with simplicity and maintainability:

- **Frontend**: I chose **React with Vite** for a blazing-fast development experience and optimized production builds. For styling, I used **Tailwind CSS** to rapidly build a clean, custom, and responsive UI from scratch without relying on heavy component libraries. 
- **Backend**: I went with a **Node.js & Express** REST API. It's lightweight, scalable, and pairs perfectly with a JSON-heavy frontend.
- **Database**: **MongoDB (via Mongoose)** was chosen for its flexibility. Since tasks and projects are highly relational but often evolve rapidly in structure, a NoSQL approach allowed for rapid iteration while still enforcing strict data schemas via Mongoose models.
- **Security**: Authentication is handled via **JSON Web Tokens (JWT)** and **bcrypt** for password hashing. I implemented custom middleware on the backend to intercept requests and enforce Role-Based Access Control (RBAC), ensuring that only authorized Admins can mutate project structures or assign tasks.

---

## ✨ Key Features

- **Role-Based Access Control (RBAC)**: Distinct permissions for `Admin` (full control over projects and tasks) and `Member` (limited to viewing and updating their own assigned tasks).
- **Secure Authentication**: Complete signup and login flows with secure session persistence.
- **Project Workspaces**: Admins can spin up new projects and dynamically assign registered users to them as team members.
- **Task Delegation**: Complete task management, including due dates, project mapping, and user assignment.
- **Interactive Dashboard**: A high-level analytics view calculating total, completed, pending, and overdue tasks at a glance.
- **Responsive Design**: Fully responsive interface that works beautifully on mobile devices, tablets, and desktops.

---

## 🛠️ Tech Stack

**Client:** React, Vite, Tailwind CSS, React Router, Axios, Lucide Icons  
**Server:** Node.js, Express.js  
**Database:** MongoDB, Mongoose  
**Auth:** JWT, bcryptjs  

---
## 🧪 Recommended Testing Flow

To easily test the role-based features, I recommend this quick flow:
1. Sign up as a new user and select the **Admin** role.
2. Sign up a second user and select the **Member** role.
3. Log in as the Admin, create a new Project, add the Member to it, and assign them a Task.
4. Log out and log back in as the Member to see their customized dashboard and update the assigned task's status to "completed"!

---

Thank you again for reviewing my code. I'm looking forward to the opportunity to discuss my technical choices, code structure, and potential improvements with the engineering team!
