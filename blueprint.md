
# Project Blueprint

## Overview

This project is a website for the Bhartiya Yuva Manch 2025 event. It is a single-page application designed to provide information about the event and its various competitions.

## Style and Design

*   **Color Palette:** The primary color is dark blue (`#00008b`), with a light blue (`#f0f8ff`) for content backgrounds. Text is generally black, with blue used for interactive elements on hover.
*   **Typography:** The Poppins font is used for its modern and clean look. Font sizes are responsive.
*   **Iconography:** Font Awesome icons are used for social media links and UI elements.
*   **Visual Effects:** The hero section has a frosted glass effect. Event cards have a subtle hover animation and box shadow.
*   **Layout:** The layout is mobile-first and responsive, using flexbox and grid for alignment.

## Features

*   **Hero Section:** A full-screen (`100vh`) hero section with a background image and frosted glass effect. It includes the event title, a logo placeholder, social media links, and a "scroll down" indicator.
*   **Explore Events Section:**
    *   A section title with a decorative underline.
    *   Filter tabs (tags) to filter the events shown.
    *   A grid of event cards that are dynamically generated from a JavaScript array.
*   **Event Cards:**
    *   Rectangular cards with rounded corners and a box shadow.
    *   A hover effect that lifts the card and changes the title color to blue.
    *   Each card displays the event title and a brief description.
*   **Dynamic Content:** Event data is stored in a JavaScript array (`main.js`), making it easy to add, update, or remove events without changing the HTML.
*   **Filtering:** Users can click on the filter tabs to see events of a specific category. By default, the latest 5 events are shown.
*   **About the Event Section:** A section with a detailed description of the main event.

## Current Plan

1.  **Update `index.html`:** Add the filter tabs and a container for the event cards within the `explore-events` section.
2.  **Update `style.css`:**
    *   Add styles for the filter tabs, including an active state.
    *   Add styles for the event cards, including rounded corners, a box shadow, and a hover animation (`transform: translateY(-5px)`).
    *   Style the card title to change from black to blue on hover.
3.  **Update `main.js`:**
    *   Expand the `events` array to include more details and a `tags` property for each event.
    *   Implement a `renderEvents` function to display the event cards.
    *   Add event listeners to the filter tabs to filter the events and re-render the cards.
    *   Call `renderEvents` on initial page load to show the latest 5 events.
