

document.addEventListener("DOMContentLoaded", () => {
    const generateOTP = document.getElementById("generateOTP");
    const validateOTP = document.getElementById("validateOTP");
    const otpInput = document.getElementById("otpInput");
    const messageBox = document.getElementById("message");

    generateOTP.addEventListener("click", () => {
        //math : for generating numerical formulas
        const otp = Math.floor(100000 + Math.random() * 999999);  // we take the random values from 100000 to 999999 (6 digits)

        // Browser Storage :
        localStorage.setItem("obtainedOTP", otp); //Inside SetItem("keyName", keyValue ) => we pass 2 parameters inside setItem.
        messageBox.innerText = `OTP Generated ${otp}`;
    });

      // OTP Validation
    validateOTP.addEventListener("click", () => {
        const enteredOtp = otpInput.value;
        const storedOtp = localStorage.getItem("obtainedOTP");

        if(enteredOtp === storedOtp){
            messageBox.innerText = "OTP Verified";
            otpInput.value = "";
        }else{
            messageBox.innerText = "Invalid OTP";
        }
    })

})


















