const otp = require('../utils/otp');
const UserApi = require('../models/userModels');

const userOtp = async (req,res) =>{
    let {otp} = req.body;
    if(!otp){
        return res.status(400).json({
            success : false,
            message : 'Please Enter Your OTP',
        });
    };
    let validOtp = await UserApi.findOne({otp : otp});
    if(validOtp.otp !== otp){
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