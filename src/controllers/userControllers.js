const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel')

const userRegister = async (req, res) => {
    const {username, password, role} = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({username, password : hashedPassword, role});
        await newUser.save();
        return res.status(201).json({
            message : `New user registered successfully with username ${username}`
        })
        
    } catch (error) {
        return res.status(500).json({
            message : `something went wrong, ${error}`
        })
    }
}

const userLogin = async (req, res) => {
    const {username, password} = req.body;
    try {
        const user = await User.findOne({username})
        if(!user){
            return res.status(404).json({
                message: 'No user with this credentials'
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({
                message : 'Invalid Credentials'
            })
        }

        const token = jwt.sign(
            { id : user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            {expiresIn : '1h'}
        )

        return res.status(200).json({
            token : token
        })

    } catch (error) {
          return res.status(500).json({
            message : `something went wrong, ${error}`
        })
    }
}

module.exports = {
    userRegister,
    userLogin
}