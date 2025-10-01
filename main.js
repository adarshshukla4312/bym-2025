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

    if (event === "Youth Summit") {
      // Add the youth-summit class for specific styling
      eventCard.classList.add("youth-summit");
      
      // Create the event name element
      const eventName = document.createElement("span");
      eventName.textContent = event;
      eventName.classList.add("event-name");
      eventCard.appendChild(eventName);

      // Create button container for overlay
      const buttonContainer = document.createElement("div");
      buttonContainer.classList.add("button-container");

      const mauButton = document.createElement("button");
      mauButton.textContent = "MAU";
      mauButton.classList.add("event-button");

      const internationalButton = document.createElement("button");
      internationalButton.textContent = "International";
      internationalButton.classList.add("event-button");

      buttonContainer.appendChild(mauButton);
      buttonContainer.appendChild(internationalButton);
      eventCard.appendChild(buttonContainer);
    } else {
      // For other events, create a span element for consistent styling
      const eventName = document.createElement("span");
      eventName.textContent = event;
      eventName.classList.add("event-name");
      eventCard.appendChild(eventName);
    }

    eventsContainer.appendChild(eventCard);
  });

  const hamburgerButton = document.getElementById("hamburger-button");
  const mobileMenu = document.getElementById("mobile-menu");

  hamburgerButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
});