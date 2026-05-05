const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json())
app.use(express.static('public'))

// 1. MongoDB Connect Karo
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('DB Error:', err))

// 2. Student ka Schema Banao
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String
})
const Student = mongoose.model('Student', studentSchema)

// 3. GET API - Students Lene Ke Liye
app.get('/api/students', async (req, res) => {
  const students = await Student.find()
  res.json(students)
})

// 4. POST API - Student Add Karne Ke Liye - YE MISSING HAI
app.post('/api/students', async (req, res) => {
  try {
    const newStudent = new Student(req.body)
    await newStudent.save()
    res.status(201).json(newStudent)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})