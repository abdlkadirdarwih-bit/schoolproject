


const mongoose = require('mongoose');



const EmployeeSchema = new mongoose.Schema({
   name: String,
email: String,
phone: String,
address: String,
street: String,
building: String,
floor: String,
apartmentNumber: String,
password: String,
confirmPassword: String

})

const EmployeeModel = mongoose.model("signuptalabes", EmployeeSchema)

module.exports =  EmployeeModel








 
// To create (insert) data in MongoDB from a React.js project, you typically follow this structure:


// ---

// Step-by-Step Guide

// 1. Backend Setup (Node.js + Express + MongoDB)

// You'll need a backend server to handle requests from your React app.

// Example: server.js

// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

// const app = express();
// app.use(express.json());
// app.use(cors());

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/mydb', { useNewUrlParser: true, useUnifiedTopology: true });

// // Define Schema and Model
// const UserSchema = new mongoose.Schema({ name: String, age: Number });
// const User = mongoose.model('User', UserSchema);

// // Create Route (POST)
// app.post('/api/users', async (req, res) => {
//   try {
//     const newUser = await User.create(req.body); 
//     res.status(201).json(newUser);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// app.listen(5000, () => console.log('Server running on port 5000'));


// ---

// 2. Frontend Setup (React.js)

// In your React component, use fetch or axios to send data to the backend.

// Example: Create Form in React

// import { useState } from 'react';
// import axios from 'axios';

// function CreateUser() {
//   const [name, setName] = useState('');
//   const [age, setAge] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('http://localhost:5000/api/users', { name, age });
//       console.log('User created:', res.data);
//     } catch (err) {
//       console.error('Error creating user:', err.response?.data);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
//       <input value={age} onChange={e => setAge(e.target.value)} placeholder="Age" type="number" />
//       <button type="submit">Create User</button>
//     </form>
//   );
// }

// export default CreateUser;


