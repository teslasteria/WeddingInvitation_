
// ======================================================
// WEDDING INVITATION
// Konstantin & Ulyana
// Wedding date: August 13, 2027
// ======================================================


// ------------------------------------------------------
// 1. WEDDING CONFIGURATION
// Все основные данные свадьбы находятся здесь.
// ------------------------------------------------------

// Remove the previous section anchor from the URL.
if (window.location.hash) {

    history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
    );

}

// Reset scroll position when the page opens.
window.addEventListener("pageshow", () => {

    document.documentElement.style.scrollBehavior = "auto";

    window.scrollTo(0, 0);

});

const weddingConfig = {
    date: "2027-08-13T00:00:00",
    venueName: "Нью-Ветлуга – Парк",
    venueAddress: "Костромская область, город Шарья, Нью-Ветлуга – Парк.",
    venueShort: "Нью-Ветлуга – Парк",
    mapUrl: "https://yandex.ru/maps/org/nyu_vetluga_park/190888257286/?ll=45.396135%2C58.339108&mode=search&sctx=ZAAAAAgBEAAaKAoSCcQihh3GukZAEZ1jQPZ6J01AEhIJDVUxlX7C0T8RhbTGoBNCtz8iBgABAgMEBSgKOABArYQGSAFqAnJ1nQHNzMw9oAEAqAEAvQEMC%2BwWwgEGhs7OjscFggIa0YjQsNGA0YzRjyDRgtGD0YAg0LHQsNC30LCKAgCSAgUxMDcwNJoCDGRlc2t0b3AtbWFwcw%3D%3D&sll=45.396135%2C58.339108&sspn=0.222294%2C0.072715&text=%D1%88%D0%B0%D1%80%D1%8C%D1%8F%20%D1%82%D1%83%D1%80%20%D0%B1%D0%B0%D0%B7%D0%B0&z=12.65"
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
