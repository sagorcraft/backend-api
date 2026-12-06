const otpGenerator = require('otp-generator');

const otp =  () =>{
  return otpGenerator.generate(6, {
         upperCaseAlphabets: false,
          specialChars: false,
          lowerCaseAlphabets : false,
          digits : true, 
        });
};

module.exports = otp;