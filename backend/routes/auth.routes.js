import express from 'express'
import User from '../models/User.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const router = express.Router()

router.post('/signup', async (req, res) => {
    try {

        const { name, email, password, } = req.body;
        // console.log(req.body);

        const hashPassword = await bcrypt.hash(password, 10)
        const singup = await User.create({
            name,
            email,
            password: hashPassword,
            // role: admin
        })
        return res.status(200).json({ msg: 'data is create', success: true, singup })
    } catch (error) {
        return res.status(500).json(error.message)
    }

})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ msg: 'All fields are required' });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                msg: 'Invalid email'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                msg: 'Invalid password'
            });
        }
        const myKeyFortToken = process.env.SECRET_KEY;
        const token = jwt.sign({ userId: user._id }, myKeyFortToken, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            sameSite: 'lax',
        });

        return res.status(200).json({
            success: true,
            msg: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Server error' });
    }
});








export default router