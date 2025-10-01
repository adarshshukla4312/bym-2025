document.addEventListener("DOMContentLoaded", () => {
  const events = [
    "Youth Summit",
    "Debate Competition",
    "Music Competition",
    "Business Case Study",
    "Marketing Marathon",
  ];

  const eventsContainer = document.getElementById("events-container");

  events.forEach((event) => {
    const eventCard = document.createElement("div");
    eventCard.classList.add("event-card");
    
    // Create a span element for consistent styling
    const eventName = document.createElement("span");
    eventName.textContent = event;
    eventName.classList.add("event-name");
    eventCard.appendChild(eventName);

    eventsContainer.appendChild(eventCard);
  });

  const hamburgerButton = document.getElementById("hamburger-button");
  const mobileMenu = document.getElementById("mobile-menu");

  hamburgerButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
});