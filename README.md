# REST API Development

A comprehensive **REST API** built with **Node.js** and **Express.js**, demonstrating professional backend development practices and API design patterns.

## 🎯 Overview

This project showcases the development of a robust REST API with proper routing, error handling, middleware integration, and database operations following industry best practices.

## ✨ Features

- 🔗 **RESTful Endpoints** - Proper HTTP methods and status codes
- 🛡️ **Error Handling** - Comprehensive error management
- 🔐 **Middleware** - Authentication, validation, logging
- 📊 **Database Integration** - MongoDB/SQL operations
- 📚 **API Documentation** - Clear endpoint documentation
- ✅ **Validation** - Input validation and sanitization
- 🚀 **Production Ready** - Best practices implementation

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Language**: JavaScript/ES6+
- **Other**: Middleware, routing, error handling

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/Yassx00/Checkpoint-REST-API.git
cd Checkpoint-REST-API

# Install dependencies
npm install

# Create .env file with your configuration
# DATABASE_URL=your_database_url
# PORT=3000

# Start the server
npm start
```

## 🔄 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Endpoints Structure
```
GET    /api/resource       - Get all resources
GET    /api/resource/:id   - Get specific resource
POST   /api/resource       - Create new resource
PUT    /api/resource/:id   - Update resource
DELETE /api/resource/:id   - Delete resource
```

## 📋 Project Structure

```
├── routes/           # API route handlers
├── controllers/      # Business logic
├── models/           # Database models
├── middleware/       # Custom middleware
├── config/           # Configuration files
├── utils/            # Utility functions
└── server.js         # Main application file
```

## 🏃 Running the Project

```bash
# Development mode
npm run dev

# Production mode
npm start

# Run tests
npm test
```

## 📝 API Response Format

### Success Response
```json
{
  "success": true,
  "data": { /* your data */ },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

## 🔑 Key Concepts

- **HTTP Methods**: GET, POST, PUT, DELETE, PATCH
- **Status Codes**: 200, 201, 400, 401, 404, 500
- **Middleware**: Request/response processing
- **Routing**: Organized endpoint management
- **Error Handling**: Try-catch, error middleware
- **Validation**: Input data validation

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [RESTful API Design Best Practices](https://restfulapi.net/)
- [HTTP Status Codes](https://httpwg.org/specs/rfc9110.html)

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📄 License

This project is open source and available under the MIT License.

---

**Author**: [Yassx00](https://github.com/Yassx00)
