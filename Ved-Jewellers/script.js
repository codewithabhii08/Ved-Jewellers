// VED JEWELLERS - update the shop details below before publishing.
const SHOP = {
  phoneDisplay: "8299774656, 9410397323",
  whatsappNumber: "918299774656", // digits only, include country code 91
  address: "Fatima Hospital Road, Gorakhpur",
  openingHours: "09:00 AM TO 08:00 PM"
};

document.getElementById("year").textContent = new Date().getFullYear();

const phoneText = document.getElementById("phoneText");
phoneText.textContent = SHOP.phoneDisplay;
phoneText.href = SHOP.whatsappNumber.includes("X") ? "#" : `tel:+${SHOP.whatsappNumber}`;
document.getElementById("addressText").textContent = SHOP.address;
document.getElementById("openingHoursText").textContent = SHOP.openingHours;

const message = encodeURIComponent("Hello VED JEWELLERS, I would like to know more about your jewellery collection.");
const whatsappUrl = SHOP.whatsappNumber.includes("X")
  ? "https://wa.me/"
  : `https://wa.me/${SHOP.whatsappNumber}?text=${message}`;
document.getElementById("whatsappLink").href = whatsappUrl;
document.getElementById("floatingWhatsapp").href = whatsappUrl;

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 450);
});
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const enquiryForm = document.getElementById("enquiryForm");
const shopEmail = "vedjewellers@gmail.com";

function getEnquiryDetails() {
  if (!enquiryForm.checkValidity()) {
    enquiryForm.reportValidity();
    return null;
  }

  const data = new FormData(enquiryForm);
  return {
    name: data.get("name").trim(),
    phone: data.get("phone").trim(),
    interest: data.get("interest"),
    message: data.get("message").trim()
  };
}

function buildEnquiryMessage(details) {
  return [
    "Hello VED JEWELLERS,",
    "",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Interested in: ${details.interest}`,
    `Message: ${details.message || "No additional message"}`
  ].join("\n");
}

document.getElementById("whatsappEnquiry").addEventListener("click", () => {
  const details = getEnquiryDetails();
  if (!details) return;

  const url = `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(buildEnquiryMessage(details))}`;
  window.open(url, "_blank", "noopener");
});

document.getElementById("emailEnquiry").addEventListener("click", () => {
  const details = getEnquiryDetails();
  if (!details) return;

  const subject = encodeURIComponent(`Jewellery enquiry - ${details.interest}`);
  const body = encodeURIComponent(buildEnquiryMessage(details));
  window.location.href = `mailto:${shopEmail}?subject=${subject}&body=${body}`;
});
