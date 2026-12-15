[← Back to Course Journal](../README.md)

<div align="center">

# Week 02: Full Stack Environment Setup

![Week](https://img.shields.io/badge/Week-02-blue?style=flat-square)
![Status](https://img.shields.io/badge/Status-Completed-2ea44f?style=flat-square)
![Topic](https://img.shields.io/badge/Focus-Environment%20Setup-orange?style=flat-square)

</div>

---

## Overview

Set up the local development environment for the full stack workflow—installing the JavaScript runtime, backend framework, frontend tooling (React and Angular), and MongoDB.

---

## 1. Node.js

**Node.js** is a JavaScript runtime environment created by **Ryan Dahl** in **2009** that lets you run JavaScript outside the browser directly on your PC.

### Installation (Windows PowerShell)
```powershell
winget install OpenJS.NodeJS.LTS
```

### Verification (Command Prompt / Terminal)
```bash
node --version
node
```
Once Node.js is installed, you are ready to run JavaScript locally on your PC.

---

## 2. Express.js

**Express.js** is a minimal web framework built on top of Node.js.

### Initialize Node.js & Install Express
Run the following in the built-in terminal:
```bash
npm init -y
npm install express
```
Once installed, import Express into your project and you are good to go.

---

## 3. React (with Vite)

Modern React projects are created using **Vite**.

### Create a React App
```bash
# Interactive setup
npm create vite@latest

# Direct setup with React template
npm create vite@latest my-react-app -- --template react
```

### Run the Development Server
```bash
cd my-react-app
npm install
npm run dev
```
React will start on Vite at:
```text
Local: http://localhost:5173/
```

---

## 4. Angular

Angular projects can be set up using the **Angular CLI**.

### Global Installation
```bash
npm install -g @angular/cli
```

### Verification
```bash
ng version
```

---

## 5. MongoDB

### Local Server
* Download and install **MongoDB Community Edition**.
* Restart your PC after installation so the MongoDB server starts automatically.

### MongoDB GUI Options
| Tool | Type | Description |
| :--- | :--- | :--- |
| **MongoDB Compass** | Desktop GUI | Visual tool to explore and manage local or remote databases |
| **MongoDB Atlas** | Cloud Platform | Managed cloud database with a built-in web interface |

---

<div align="center">

[← Previous: Week 01](./week-1.md) &nbsp; • &nbsp; [Next: Week 03 →](./week-3.md)

</div>
