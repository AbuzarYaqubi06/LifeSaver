// Load existing donors from localStorage
function getDonors() {
    return JSON.parse(localStorage.getItem("donors")) || [];
  }
  
  // Save donor list to localStorage
  function saveDonors(donors) {
    localStorage.setItem("donors", JSON.stringify(donors));
  }
  
  // Validate email format
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  // Validate phone number (Indian format - 10 digits)
  function isValidPhone(phone) {
    return /^[6-9]\d{9}$/.test(phone);
  }
  
  // Check if phone number already exists
  function isPhoneUnique(phone, donors) {
    return !donors.some(donor => donor.phone === phone);
  }
  
  // Handle form submission
  const donorForm = document.getElementById("donorForm");
  if (donorForm) {
    donorForm.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const bloodGroup = document.getElementById("bloodGroup").value;
      const state = document.getElementById("state").value;
      const city = document.getElementById("city").value;
  
      const donors = getDonors();
  
      if (!isValidEmail(email)) {
        alert("Please enter a valid email address.");
        return;
      }
  
      if (!isValidPhone(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
      }
  
      if (!isPhoneUnique(phone, donors)) {
        alert("This phone number is already registered.");
        return;
      }
  
      const donor = {
        name,
        email,
        phone,
        bloodGroup,
        state,
        city
      };
  
      donors.push(donor);
      saveDonors(donors);
      alert("Registration successful!");
  
      donorForm.reset();
      document.getElementById("city").innerHTML = '<option value="">Select City</option>';
    });
  }
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById("loadingScreen").classList.add("hide-loader");
      document.body.classList.add("loaded");
    }, 2000); // Wait 2 seconds before hiding
  });