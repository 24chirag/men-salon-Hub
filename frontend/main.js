const BASE_URL = "http://localhost:3000/api";

// ---------- SOFT-LOGIN ENFORCEMENT ----------
function ensureLogin() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login first!");
    window.location.href = "login.html";
    return false;
  }
  return true;
}

// ---------- NAVBAR LOGIN/LOGOUT ----------
const token = localStorage.getItem("token");
const loginLink = document.getElementById("login-link");
const logoutBtn = document.getElementById("logout-btn");

if (token) {
  loginLink.style.display = "none";       // hide login
  logoutBtn.style.display = "inline-block"; // show logout
}

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  alert("Logged out successfully!");
  window.location.reload();
});

// ---------- FETCH NEARBY SALONS ----------
async function fetchNearbySalons(lat, lng) {
  try {
    const response = await fetch(`${BASE_URL}/salons/nearby?lat=${lat}&lng=${lng}&radius=5`);
    const salons = await response.json();
    displaySalons(salons);
  } catch (err) {
    console.error("Error fetching nearby salons:", err);
  }
}

// ---------- DISPLAY SALON CARDS ----------
function displaySalons(salons) {
  const salonContainer = document.getElementById("salon-list");
  salonContainer.innerHTML = "";

  if (!salons.length) {
    salonContainer.innerHTML = "<p>No salons found near this location.</p>";
    return;
  }

  salons.forEach((salon) => {
    const card = document.createElement("div");
    card.className = "salon-card";
    card.innerHTML = `
      <h3>${salon.name}</h3>
      <p>${salon.address}</p>
      <p>Rating: ${salon.rating || "N/A"} ⭐</p>
    `;

    // ---------- CLICK TO OPEN PROFILE ----------
    card.addEventListener("click", () => {
      if (!ensureLogin()) return; // redirect if not logged in
      localStorage.setItem("selectedSalonId", salon._id);
      window.location.href = "salon-profile.html";
    });

    salonContainer.appendChild(card);
  });
}

// ---------- USE CURRENT LOCATION BUTTON ----------
function useCurrentLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      fetchNearbySalons(lat, lng);
    },
    (err) => {
      console.error("Error getting location:", err);
      alert("Unable to get location");
    }
  );
}

// ---------- ON PAGE LOAD: optional default salons ----------
window.addEventListener("DOMContentLoaded", () => {
  const defaultLat = 28.630822;
  const defaultLng = 77.454455;
  fetchNearbySalons(defaultLat, defaultLng);
});
