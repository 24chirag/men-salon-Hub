const BASE_URL = "http://localhost:3000/api";

// Get selected salon ID from localStorage
const salonId = localStorage.getItem("selectedSalonId");

if (!salonId) {
  document.getElementById("profile-container").innerHTML =
    "<p>No salon selected!</p>";
} else {
  fetch(`${BASE_URL}/salons/${salonId}`)
    .then((res) => res.json())
    .then((salon) => {
      displaySalonProfile(salon);
    })
    .catch((err) => {
      console.error(err);
      document.getElementById("profile-container").innerHTML =
        "<p>Error loading salon profile.</p>";
    });
}

// ---------------- HELPER: Soft-login enforcement ----------------
function ensureLogin() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login first!");
    window.location.href = "login.html";
    return false;
  }
  return true;
}

// ---------------- DISPLAY SALON DETAILS ----------------
function displaySalonProfile(salon) {
  const container = document.getElementById("profile-container");
  container.innerHTML = `
    <h2>${salon.name}</h2>
    <p><strong>Address:</strong> ${salon.address}</p>
    <p><strong>Rating:</strong> ${salon.rating || "N/A"} ⭐</p>
    <p><strong>Opening:</strong> ${salon.openingTime || "N/A"}</p>
    <p><strong>Closing:</strong> ${salon.closingTime || "N/A"}</p>
    <h3>Services</h3>
    <ul id="service-list"></ul>
    <button id="book-now">Book Now</button>
  `;

  // Fetch services for this salon
  fetch(`${BASE_URL}/services?salonId=${salon._id}`)
    .then((res) => res.json())
    .then((services) => {
      const serviceList = document.getElementById("service-list");
      services.forEach((s) => {
        const li = document.createElement("li");
        li.textContent = `${s.serviceName} - ₹${s.price}`;
        serviceList.appendChild(li);
      });
    });

  // ---------------- BOOK NOW BUTTON ----------------
  document.getElementById("book-now").addEventListener("click", () => {
    if (!ensureLogin()) return; // redirect if not logged in

    // Proceed to booking page / modal
    window.location.href = `booking.html?salonId=${salon._id}`;
  });
}
