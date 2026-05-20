// ==========================================================================
// 4. SECURE ACQUISITION PROCEED & ADDRESS MODAL (WITH LIVE OTP VERIFICATION)
// ==========================================================================
let generatedSystemOTP = null;
let savedCustomerDetails = null;

function handleBuy(productName, price) {
    if (!isUserLoggedIn) {
        alert("Authentication required. Please access the Customer Portal to register.");
        openLuxurySection('userPanel');
        return;
    }
    currentCheckoutItem = { name: productName, price: parseFloat(price) };
    document.getElementById('checkoutItemDetails').innerText = `${productName} — ₹${price.toLocaleString('en-IN')}.00`;
    document.getElementById('addressModal').style.display = 'block';
}

// Handling Address Submission and Triggering OTP Screen
document.getElementById('addressForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Saving customer input details
    savedCustomerDetails = {
        name: document.getElementById('shipName').value,
        phone: document.getElementById('shipPhone').value,
        street: document.getElementById('shipStreet').value,
        city: document.getElementById('shipCity').value,
        pincode: document.getElementById('shipPincode').value
    };
    
    // Generate a secure 6-digit verification code
    generatedSystemOTP = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Displaying the live code to the customer for verification
    alert(`[Maison Security Center]\nVerification code generated for phone number ${savedCustomerDetails.phone}: ${generatedSystemOTP}`);
    
    // Switch Address Modal view to OTP Verification View
    showOtpVerificationUI();
});

// Function to inject OTP input elements dynamically inside the modal window
function showOtpVerificationUI() {
    const modalContent = document.getElementById('addressModal');
    if (!modalContent) return;

    // Creating a clean and beautiful OTP verification popup interface
    modalContent.innerHTML = `
        <div style="background:#fff; padding:30px; max-width:400px; margin:10% auto; border-radius:12px; text-align:center; font-family:'Segoe UI', sans-serif; box-shadow:0 4px 20px rgba(0,0,0,0.15);">
            <h2 style="font-size:20px; color:#111; margin-bottom:10px;">Security Verification</h2>
            <p style="font-size:13px; color:#666; margin-bottom:20px;">Please enter the 6-digit authentication code displayed on your screen to proceed.</p>
            
            <input type="text" id="enteredUserOtp" placeholder="Enter 6-Digit Code" maxlength="6" 
                   style="width:80%; padding:12px; font-size:16px; text-align:center; border:1px solid #ccc; border-radius:6px; margin-bottom:20px; font-weight:bold; letter-spacing:4px;">
            
            <button onclick="verifyCustomerOtp()" 
                    style="width:85%; background:#1e4a75; color:#fff; padding:12px; font-size:13px; font-weight:bold; border:none; border-radius:6px; cursor:pointer; text-transform:uppercase;">
                Verify & Proceed to Pay
            </button>
            
            <p id="otpErrorLog" style="color:red; font-size:12px; margin-top:10px; display:none;"></p>
        </div>
    `;
}

// Verification Engine to crosscheck entered OTP with generated code
function verifyCustomerOtp() {
    const userEnteredCode = document.getElementById('enteredUserOtp').value;
    const errorDisplay = document.getElementById('otpErrorLog');

    if (userEnteredCode === generatedSystemOTP) {
        document.getElementById('addressModal').style.display = 'none';
        
        // OTP Success - Triggering the payment gateway interface with saved user data
        openMasterPaymentGateway(
            savedCustomerDetails.name, 
            savedCustomerDetails.phone, 
            savedCustomerDetails.street, 
            savedCustomerDetails.city, 
            savedCustomerDetails.pincode
        );
    } else {
        // Handling wrong inputs gracefully
        errorDisplay.innerText = "Invalid security code. Access denied. Please double check.";
        errorDisplay.style.display = "block";
    }
}

document.getElementById('closeAddress').onclick = () => {
    document.getElementById('addressModal').style.display = 'none';
};
