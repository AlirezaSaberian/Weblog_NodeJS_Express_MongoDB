# 🖋️ Modern Weblog Platform (Node.js MVC)

A robust, full-stack blogging application built with **Node.js**, **Express 5**, and **MongoDB**. This project follows the **MVC (Model-View-Controller)** design pattern and features a modern tech stack for security and performance.

---

## 🚀 Key Features

- **Advanced Auth System:** Secure user authentication using `Passport.js` (Local Strategy) and `BcryptJS` for password hashing.
- **Image Pipeline:** Automated image uploading and optimization (resizing/conversion) using `Multer` and `Sharp`.
- **Validation:** Strict schema-based data validation using `Yup`.
- **Session Management:** Persistent user sessions stored in MongoDB using `connect-mongo`.
- **Dynamic UI:** Server-side rendering with `EJS` templates and modular layouts.
- **Error Handling:** Centralized global error handling with custom views for 404 and 500 errors.

## 🛠️ Tech Stack

- **Framework:** Express.js (v5.1.0)
- **Database:** MongoDB & Mongoose (v9.1.5)
- **View Engine:** EJS (Embedded JavaScript)
- **Authentication:** Passport.js
- **Media Handling:** Sharp (Processing) & Multer (Uploads)
- **Security:** BcryptJS, and Yup validation

## ⚙️ Installation & Setup

1. **Clone the repo**:

```bash
git clone [https://github.com/AlirezaSaberian/Weblog_NodeJS_Express_MongoDB.git](https://github.com/AlirezaSaberian/Weblog_NodeJS_Express_MongoDB.git)
```

2. **Install dependencies**:

```
npm install
```

3. **Environment Variables**:
   
   Create a config/config.env file (see config.env.example) and add your credentials.

5. **Start the application**:

```
npm start
```
