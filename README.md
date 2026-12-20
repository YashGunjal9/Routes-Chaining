# ExpressJS Route Chaining

A simple Node.js and Express.js project demonstrating **Route Chaining** using `app.route()` to handle multiple HTTP methods for the same URL.

## 🚀 Features

- Get all books using `GET /books`
- Add a new book using `POST /books`
- Delete all books using `DELETE /books`
- Get a single book using `GET /books/:id`
- Update a book using `PUT /books/:id`
- Delete a single book using `DELETE /books/:id`
- Demonstrates ExpressJS route chaining with `app.route()`.

## 🛠️ Technologies Used

- Node.js
- Express.js
- JavaScript

## 📂 Project Structure

```text
Mini ExpressJS Project/
│
├── Routes Chaining.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project Folder

```bash
cd "Mini ExpressJS Project"
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
node "Routes Chaining.js"
```

### 5. Open in Browser

```text
http://localhost:3000
```

## 🔗 API Routes

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Get all books |
| POST | `/books` | Add a new book |
| DELETE | `/books` | Delete all books |
| GET | `/books/:id` | Get a single book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a single book |

## 🧪 Testing the API

Use **Postman**, **Thunder Client**, or another API testing tool.

Example endpoints:

```text
GET     http://localhost:3000/books
POST    http://localhost:3000/books
DELETE  http://localhost:3000/books

GET     http://localhost:3000/books/101
PUT     http://localhost:3000/books/101
DELETE  http://localhost:3000/books/101
```

## 📚 What I Learned

- Initializing an Express.js application.
- Creating routes using HTTP methods.
- Understanding GET, POST, PUT, and DELETE requests.
- Using route parameters with `req.params`.
- Implementing route chaining using `app.route()`.
- Handling multiple HTTP methods for the same endpoint.

## 👨‍💻 Author

**Yash Gunjal**

Computer Engineering Student

## 📄 License

This project is licensed under the ISC License.
