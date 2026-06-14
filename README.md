# REST API using Node.js and Express.js

## Overview

This project is a simple REST API built with Node.js and Express.js. It demonstrates the basic CRUD (Create, Read, Update, Delete) operations on a Todo resource and includes middleware for request authentication.

## Features

* Create a new Todo
* Get all Todos
* Get a Todo by ID
* Update a Todo
* Delete a Todo
* Authentication middleware example
* UUID-based Todo IDs
* JSON request and response handling

## Technologies Used

* Node.js
* Express.js
* UUID

## Project Structure

```
project/
│── app.js
│── package.json
│── package-lock.json
│── README.md
│── .gitignore
│
├── middleware/
│     └── checkAuth.js
│
└── routes/
      └── todo.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/ibad-r/REST-API.git
```

Move into the project directory:

```bash
cd project-name
```

Install dependencies:

```bash
npm install
```

## Run the project
```bash
run in terminal:
npm run dev
```

The server will start on the configured port.
http://localhost:3080/todos
Test is Postman

---

## API Endpoints

### Get all Todos

```
GET /todos
```

### Get Todo by ID

```
GET /todos/:id
```

### Create Todo

```
POST /todos
```

Example Body:

```json
{
  "task": "Learn Express.js"
}
```

### Update Todo

```
PUT /todos/:id
```

### Delete Todo

```
DELETE /todos/:id
```

---

## Authentication Middleware

Some routes use a middleware that checks the request header:

```
authenticated: yes
```

If the header is missing or invalid, the API returns:

```json
{
  "msg": "not authenticated"
}
```

with HTTP status code **403 Forbidden**.

---

## Sample Response

```json
{
  "id": "9b012917-c298-46aa-b7df-d82d7dec23ed",
  "task": "Learn REST API",
  "completed": false
}
```

---

## Author

**Ibad Ur Rehman**

Software Engineering Student

Learning Backend Development with Node.js and Express.js Typescript.
