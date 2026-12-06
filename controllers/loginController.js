const UserApi = require('../models/userModels');
const bcrypt = require('bcrypt');

const loginConteroller = async (req,res)=>{

    let {email,password} = req.body;

    // Email check============
    if(!email){
        return res.status(400).json({
            success : false,
            message :'Please Enter Your Email',
        });
    };
    // password check  
    if(!password){
        return res.status(400).json({
            success : false,
            message : 'Please Enter Your Password',
        });
    };
    // existing User=============
    const userExist = await UserApi.findOne({email : email});

    if(!userExist){
        return res.status(404).json({
            success : false,
            message : 'User Not Found! Please Register First',
        });
    };
    // password match =======
   

    let isMatch = bcrypt.compareSync(password, userExist.password);

    if(!isMatch){
        return res.status(400).json({
            success : false,
            message : 'Please Enter valid Email Or Password',
        });
    };

   return res.status(200).json({
        success : true,
        message : 'Login successful',
        data : {
            fullName : userExist.fullName,
            email : userExist.email
        }
    });
};

module.exports = loginConteroller;
