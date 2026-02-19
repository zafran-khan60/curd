import express from 'express'
import User from '../models/User.js'
import bcrypt from 'bcrypt'

const router = express.Router()

router.post('/signup', async (req, res) => {
    try {

        const { name, email, password, } = req.body;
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

router.post('/login', (req, res) => {
    try {
        const {email, password} = req.body;
    } catch (error) {
        return res.status(500).json(error.message)
    }
})








export default router