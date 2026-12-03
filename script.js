
// ======================================================
// WEDDING INVITATION
// Konstantin & Ulyana
// Wedding date: August 13, 2027
// ======================================================


// ------------------------------------------------------
// 1. WEDDING CONFIGURATION
// Все основные данные свадьбы находятся здесь.
// ------------------------------------------------------

const weddingConfig = {
    date: "2027-08-13T00:00:00",

    venueName: "Место проведения уточняется",

    venueAddress: "Название площадки и точный адрес будут опубликованы дополнительно",

    venueShort: "Уточняется",

    mapUrl: ""
};


// ------------------------------------------------------
// 2. DOM SELECTOR
// Удобная функция для поиска HTML-элементов.
// ------------------------------------------------------

const $ = (selector) => document.querySelector(selector);


// ------------------------------------------------------
// 3. COUNTDOWN TIMER
// Обратный отсчёт до дня свадьбы.
// ------------------------------------------------------

function updateCountdown() {

    const targetDate = new Date(weddingConfig.date).getTime();

    const currentDate = Date.now();

    const difference = Math.max(0, targetDate - currentDate);

    // Calculate remaining time.

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    // Update HTML elements.

    $("#days").textContent = String(days).padStart(2, "0");

    $("#hours").textContent = String(hours).padStart(2, "0");

    $("#minutes").textContent = String(minutes).padStart(2, "0");

    $("#seconds").textContent = String(seconds).padStart(2, "0");
}


// Start countdown immediately.

updateCountdown();

// Update countdown every second.

window.setInterval(updateCountdown, 1000);


// ------------------------------------------------------
// 4. MOBILE NAVIGATION
// Управление мобильным меню.
// ------------------------------------------------------

const menuToggle = $(".menu-toggle");

const mainNav = $("#main-nav");


// Open and close menu.

menuToggle.addEventListener("click", () => {

    const isExpanded =
        menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );

    menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Открыть меню" : "Закрыть меню"
    );

    mainNav.classList.toggle("is-open", !isExpanded);

});


// Close menu after clicking a navigation link.

mainNav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Открыть меню"
        );

        mainNav.classList.remove("is-open");

    });

});


// ------------------------------------------------------
// 5. SCROLL ANIMATIONS
// Появление элементов при прокрутке страницы.
// ------------------------------------------------------

const revealElements = document.querySelectorAll(".reveal");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// Check browser support for IntersectionObserver.

if ("IntersectionObserver" in window && !reduceMotion) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.14
        }
    );


    // Observe all elements with the reveal class.

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    // Make all elements visible if animations are disabled.

    revealElements.forEach((element) => {

        element.classList.add("is-visible");

    });

}


// ------------------------------------------------------
// 6. VENUE INFORMATION
// Заполняем информацию о месте проведения свадьбы.
// ------------------------------------------------------

$("#venue-name").textContent = weddingConfig.venueName;

$("#venue-address").textContent = weddingConfig.venueAddress;

$("#venue-short").textContent = weddingConfig.venueShort;


// Display map link only when a real URL is provided.

const mapLink = $("#map-link");

if (weddingConfig.mapUrl.trim()) {

    mapLink.href = weddingConfig.mapUrl;

    mapLink.hidden = false;

}


// ------------------------------------------------------
// 7. TOAST NOTIFICATION
// Небольшие уведомления на сайте.
// ------------------------------------------------------

const toast = $("#toast");

let toastTimeout;


function showToast(message) {

    toast.textContent = message;

    toast.classList.add("is-visible");

    // Clear previous timeout.

    window.clearTimeout(toastTimeout);


    // Hide notification after 3.2 seconds.

    toastTimeout = window.setTimeout(() => {

        toast.classList.remove("is-visible");

    }, 3200);

}


// ------------------------------------------------------
// 8. ADD TO CALENDAR
// Создание файла календаря формата ICS.
// ------------------------------------------------------

$("#calendar-button").addEventListener("click", () => {

    // Wedding date.

    const startDate = "20270813";

    // Event ends on the following day.

    const endDate = "20270814";


    // Generate calendar content.

    const calendarContent = [

        "BEGIN:VCALENDAR",

        "VERSION:2.0",

        "PRODID:-//Konstantin and Ulyana//Wedding Invitation//RU",

        "CALSCALE:GREGORIAN",

        "BEGIN:VEVENT",

        `UID:wedding-konstantin-ulyana-${startDate}@invitation.local`,

        `DTSTAMP:${new Date()
            .toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}/, "")}`,

        `DTSTART;VALUE=DATE:${startDate}`,

        `DTEND;VALUE=DATE:${endDate}`,

        "SUMMARY:Свадьба Константина и Ульяны",

        "DESCRIPTION:Свадьба Константина и Ульяны. 13 августа 2027 года.",

        "END:VEVENT",

        "END:VCALENDAR"

    ].join("\r\n");


    // Create downloadable calendar file.

    const file = new Blob(
        [calendarContent],
        {
            type: "text/calendar;charset=utf-8"
        }
    );


    const url = URL.createObjectURL(file);


    // Create temporary download link.

    const downloadLink = document.createElement("a");

    downloadLink.href = url;

    downloadLink.download = "wedding-konstantin-ulyana.ics";


    // Trigger download.

    document.body.appendChild(downloadLink);

    downloadLink.click();

    downloadLink.remove();


    // Release temporary URL.

    URL.revokeObjectURL(url);


    // Show notification.

    showToast("Дата свадьбы добавлена в файл календаря.");

});
