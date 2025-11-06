import express from 'express';
const app = express();
import "dotenv/config";
import UserModel from './models/users/userSchema.js';
import bcrypt from 'bcrypt';


const PORT = process.env.PORT || process.env.SERVER_PORT;
import mongoose from './config.js';
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const hashedPassword = bcrypt.hashSync(password, 10)
        const user = new UserModel({
            name,
            email,
            password: hashedPassword
        })
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });

        if (user) {
            const checkPassword = bcrypt.compareSync(password, user.password)
            if (checkPassword) {
                res.status(200).send(user);
            }
            else {
                res.status(401).send("Incorrect Password");
                return;
            }
        } else {
            res.status(401).send("User not found");
            return;
        }
        res.status(201).send(user);
    } catch (error) {
        console.log(error);

        res.status(404).send({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to the database');
});
mongoose.connection.on('error', (err) => {
    console.error('Mongoose connection error:', err);
});