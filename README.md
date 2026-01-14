# 🗄️ MongoDB Atlas Connection – Express Server

A clean and minimal **Node.js + Express** backend application that demonstrates how to **connect securely to a MongoDB Atlas database** using environment variables.

This project focuses on **core backend infrastructure setup**, which serves as the foundation for all future API and application development.

---

## 🎯 Project Objectives

The goal of this project is to demonstrate:

* Setting up a MongoDB Atlas cluster
* Creating a secure database user
* Connecting an Express server to MongoDB
* Using environment variables with `dotenv`
* Verifying database connectivity through an API endpoint
* Handling connection errors gracefully

This lab emphasizes **production-ready configuration practices** and **secure database access**.

---

## 🧩 What This Application Does

* Connects to a MongoDB Atlas cluster using the official MongoDB Node.js driver
* Stores the database connection string securely in a `.env` file
* Establishes a persistent database connection on server startup
* Exposes a health-check endpoint to confirm database connectivity

---

## 🚀 API Endpoints

### **GET /**

Verifies that the server can successfully communicate with the MongoDB database.

#### ✅ Example Success Response

```json
{
    "message": "Successfully connected to the database!"
}
```

#### ❌ Example Error Response

```json
{
    "message": "Failed to connect to the database."
}
```

A `500` status code is returned if the database connection check fails.

---

## 🌐 Database Used

**MongoDB Atlas**

A fully managed cloud NoSQL database service.

* Cluster Tier: **M0 (Free Tier)**
* Authentication: **Username & Password**
* Network Access: `0.0.0.0/0` (for development purposes only)

> ⚠️ In production environments, IP access should be restricted to trusted sources only.

---

## 🛠️ Built With

* **Node.js**
* **Express** – Web server framework
* **MongoDB Node.js Driver**
* **dotenv** – Environment variable management
* **JavaScript (ES6+)**

---

## 📂 Project Structure

```
social-media-api/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

> `.env` is excluded from version control for security purposes.

---

## 🚀 Getting Started

### **1️⃣ Clone the repository**

```bash
git clone https://github.com/your-username/social-media-api
```

---

```
cd social-media-api
```

---

### **2️⃣ Install dependencies**

```bash
npm install
```

---

### **3️⃣ Create a `.env` file**

```env
MONGO_URI="your_mongodb_atlas_connection_string"
```

Replace `<password>` in the connection string with your actual database user password.

---

### **4️⃣ Run the server**

```bash
node server.js
```

The server will start on:

```
http://localhost:3001
```

---

### **5️⃣ Test the connection**

Open your browser or use **Insomnia** / **Postman**:

```
http://localhost:3001/
```

If the database connection is successful, you will see the success message.

---

## 🧠 Key Learning Takeaways

* **Environment variables protect sensitive credentials**
* **Persistent database connections** improve performance and reliability
* Health-check endpoints are useful for monitoring application status
* Proper error handling prevents crashes and improves debugging
* Secure configuration is foundational to scalable backend systems

---

## 📝 Reflection

Whitelisting IP addresses in a real production environment reduces the attack surface and prevents unauthorized access. Allowing connections from anywhere (`0.0.0.0/0`) is convenient for development but poses security risks if used in production.

The `dotenv` package allows sensitive configuration values to remain outside the codebase. In production, environment variables are commonly managed through cloud providers such as **Render**, **AWS**, **Railway**, or **Docker secrets**.

If a database connection fails, the first debugging steps include verifying the connection string, checking IP access rules, confirming user permissions, and reviewing server logs for detailed error messages.

---

## ✍️ Author

Developed by **Abenezer**

> Junior Software Engineer
