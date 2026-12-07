const otp = require('../utils/otp');
const UserApi = require('../models/userModels');
const bcrypt = require('bcrypt');

const userOtp = async (req,res) =>{
    let {otp} = req.body;
    if(!otp ){
        return res.status(400).json({
            success : false,
            message : 'Please Enter Your OTP',
        });
    };
    let validOtp = await UserApi.findOne({isVerify : false});
    if(!validOtp){
        return res.status(400).json({
            success : fasle,
            messaage : 'User Not found'
        });
    };


    const otpMatch = bcrypt.compareSync(otp,validOtp.otp);


    if(!otpMatch){
        return res.status(400).json({
            success : false,
            message : 'invalid OTP',
        });
    };
      await UserApi.findOneAndUpdate(
        { _id: validOtp._id },
        {
            otp: '',
            isVerify: true,
        }
    );
     return res.status(200).json({
        success : true,
        message : 'Verify Successful'
     });

    
    
};

module.exports = userOtp;