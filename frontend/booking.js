const BASE_URL = "http://localhost:3000/api";

// Soft-login enforcement on page load
const token = localStorage.getItem("token");
if (!token) {
  alert("Please login first!");
  window.location.href = "login.html";
}

// Get salon ID from query string
const urlParams = new URLSearchParams(window.location.search);
const salonId = urlParams.get("salonId");

// Populate services dropdown
fetch(`${BASE_URL}/services?salonId=${salonId}`)
  .then(res => res.json())
  .then(services => {
    const serviceSelect = document.getElementById("service");
    services.forEach(s => {
      const option = document.createElement("option");
      option.value = s._id;
      option.textContent = `${s.serviceName} - ₹${s.price}`;
      serviceSelect.appendChild(option);
    });
  });

// Handle booking form submit
document.getElementById("booking-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const serviceId = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  try {
    const res = await fetch(`${BASE_URL}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ salonId, serviceId, date, time })
    });

    const data = await res.json();
    if (res.ok) {
      alert("Booking successful!");
      window.location.href = "index.html";
    } else {
      alert(data.message || "Booking failed!");
    }
  } catch (err) {
    console.error(err);
    alert("Server error while booking");
  }
});
