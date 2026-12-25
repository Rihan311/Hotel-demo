
// Apna WhatsApp number yahan add karo
// Country code 91 ke saath, bina + ke
const HOTEL_NUMBER = "919999999999";

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
  navLinks.classList.toggle("active");
});

// Menu click karne par close
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Booking validation
function checkAvailability() {
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const guests = document.getElementById("guests").value;

  if (!checkin || !checkout) {
    alert("Please select check-in and check-out dates.");
    return;
  }

  if (new Date(checkout) <= new Date(checkin)) {
    alert("Check-out date must be after check-in date.");
    return;
  }

  const message =
    "Hello! I want to check room availability.\n" +
    "Check-in: " + checkin + "\n" +
    "Check-out: " + checkout + "\n" +
    "Guests: " + guests;

  openWhatsApp(message);
}

// Room booking
function bookRoom(roomName) {
  const message =
    "Hello Mountain Vista Resort!\n" +
    "I am interested in booking: " + roomName + ".\n" +
    "Please share availability and details.";

  openWhatsApp(message);
}

// Contact button
function contactHotel() {
  const message =
    "Hello! I want to know more about Mountain Vista Resort.";

  openWhatsApp(message);
}

// WhatsApp redirect
function openWhatsApp(message) {
  const url =
    "https://wa.me/" + HOTEL_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}
