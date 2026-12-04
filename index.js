
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';

// 1. Create Express App
const app = express();

// 2. Middleware
app.use(express.json());
app.use(cors());

// 3. MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

// 4. Employee Schema
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    skills: {
        type: [String],
        required: true
    }
});

// 5. Employee Model
const Employee = mongoose.model("Employee", employeeSchema, "employees");


// =================================
// ROUTE 1: Home Route
// =================================

app.get('/', (req, res) => {
    res.send("Employee API is running successfully!");
});

// =================================
// ROUTE 2: Add Employee
// =================================

app.post('/employees', async (req, res) => {
    try {
        const employee = await Employee.create(req.body);

        res.status(201).json({
            message: "Employee added successfully",
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// ROUTE 3: Get All Employees
// =================================

app.get('/employees', async (req, res) => {
    try {
        const employees = await Employee.find();

        res.status(200).json({
            message: "Employees fetched successfully",
            employees
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// ROUTE 4: Get Employee By ID
// =================================

app.get('/employees/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json(employee);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// START SERVER
// =================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
