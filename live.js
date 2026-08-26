/* =================================================
   SPORTA
   API-FOOTBALL
   EXACT COMPETITION FILTER
================================================= */


/* =========================
   API
========================= */

const API_KEY = "96f8e3abaecf9897d044ef7a693c9f6f";

const API_URL =
    "https://v3.football.api-sports.io/fixtures";

const EVENTS_URL =
    "https://v3.football.api-sports.io/fixtures/events";

const LINEUPS_URL =
    "https://v3.football.api-sports.io/fixtures/lineups";

const STATS_URL =
    "https://v3.football.api-sports.io/fixtures/statistics";


/* =========================
   ELEMENTS
========================= */

const dateNavigation =
    document.getElementById("dateNavigation");

const liveContainer =
    document.getElementById("liveContainer");

const liveDate =
    document.getElementById("liveDate");

const selectedDateTitle =
    document.getElementById("selectedDateTitle");

const refreshButton =
    document.getElementById("refreshMatches");

const leagueButtons =
    document.querySelectorAll(".league-filter");

const statusButtons =
    document.querySelectorAll(".status-filter");

const detailsOverlay =
    document.getElementById("matchDetailsOverlay");

const closeDetailsButton =
    document.getElementById("closeDetails");

const detailsTitle =
    document.getElementById("detailsTitle");

const detailsContent =
    document.getElementById("matchDetailsContent");


/* =========================
   STATE
========================= */

let selectedDate = "";

let currentLeagueFilter = "all";

let currentStatusFilter = "all";

let allMatches = [];

let isLoading = false;

let detailsLoading = false;


/* =================================================
   آسیا
================================================= */


/*
 * ایران
 *
 * Persian Gulf Pro League = 290
 * Azadegan League = 291
 * Hazfi Cup = 292
 * Iranian Super Cup = 293
 *
 * Saudi Pro League = 307
 */

const ASIA_LEAGUE_IDS = [

    290,
    291,
    292,
    293,
    307

];


/*
 * K League 1 را عمداً بر اساس
 * نام دقیق + کشور دقیق تشخیص می‌دهیم
 * تا K League 2 و K3 وارد نشوند.
 */

const K_LEAGUE_1_NAMES = [

    "K League 1",
    "K-League 1"

];

const K_LEAGUE_1_COUNTRIES = [

    "South-Korea",
    "South Korea"

];


/* =================================================
   اروپا
================================================= */

const EUROPE_LEAGUE_IDS = [

    39,   // Premier League
    140,  // La Liga
    135,  // Serie A
    78,   // Bundesliga
    61,   // Ligue 1

    2,    // Champions League
    3,    // Europa League
    848   // Conference League

];


/* =================================================
   ملی
================================================= */

const NATIONAL_LEAGUE_IDS = [

    1,    // World Cup
    4,    // Euro
    5,    // Nations League
    6,    // Africa Cup of Nations
    7,    // Asian Cup
    9,    // Copa America
    22,   // Gold Cup
    10    // International Friendlies

];


/* =================================================
   نام‌های ملی
================================================= */

const NATIONAL_LEAGUE_NAMES = [

    "World Cup",
    "World Cup - Qualification",

    "World Cup - Qualification Asia",
    "World Cup - Qualification Europe",
    "World Cup - Qualification Africa",
    "World Cup - Qualification South America",

    "Euro Championship",
    "Euro Championship - Qualification",

    "UEFA Nations League",

    "AFC Asian Cup",
    "Asian Cup - Qualification",

    "Africa Cup of Nations",
    "Africa Cup of Nations - Qualification",

    "Copa America",
    "Gold Cup",

    "Friendlies"

];


/* =================================================
   NORMALIZE
================================================= */

function normalizeText(value) {

    return String(value || "")
        .trim()
        .toLowerCase();

}


/* =================================================
   TODAY - TEHRAN
================================================= */

function getTehranToday() {

    const parts =
        new Intl.DateTimeFormat(
            "en-CA",
            {
                timeZone: "Asia/Tehran",
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }
        ).formatToParts(
            new Date()
        );


    const year =
        parts.find(
            item =>
                item.type === "year"
        )?.value;


    const month =
        parts.find(
            item =>
                item.type === "month"
        )?.value;


    const day =
        parts.find(
            item =>
                item.type === "day"
        )?.value;


    return `${year}-${month}-${day}`;

}


/* =================================================
   DATE HELPERS
================================================= */

function createUTCDate(
    dateString
) {

    const parts =
        dateString
            .split("-")
            .map(Number);


    return new Date(
        Date.UTC(
            parts[0],
            parts[1] - 1,
            parts[2]
        )
    );

}


function formatDate(
    date
) {

    const year =
        date.getUTCFullYear();


    const month =
        String(
            date.getUTCMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            date.getUTCDate()
        ).padStart(
            2,
            "0"
        );


    return `${year}-${month}-${day}`;

}


function getDateWithOffset(
    offset
) {

    const date =
        createUTCDate(
            getTehranToday()
        );


    date.setUTCDate(
        date.getUTCDate() + offset
    );


    return formatDate(
        date
    );

}


function getPersianDateInfo(
    dateString
) {

    const date =
        createUTCDate(
            dateString
        );


    return {

        weekday:
            new Intl.DateTimeFormat(
                "fa-IR",
                {
                    weekday: "long",
                    timeZone: "UTC"
                }
            ).format(date),

        day:
            new Intl.DateTimeFormat(
                "fa-IR",
                {
                    day: "numeric",
                    timeZone: "UTC"
                }
            ).format(date),

        month:
            new Intl.DateTimeFormat(
                "fa-IR",
                {
                    month: "long",
                    timeZone: "UTC"
                }
            ).format(date)

    };

}


/* =================================================
   DATE NAVIGATION
================================================= */

function buildDateNavigation() {

    dateNavigation.innerHTML = "";


    const today =
        getTehranToday();


    const dates = [

        {
            date:
                getDateWithOffset(-1),

            title:
                "دیروز"
        },

        {
            date:
                today,

            title:
                "امروز"
        },

        {
            date:
                getDateWithOffset(1),

            title:
                "فردا"
        }

    ];


    dates.forEach(
        function (item) {

            const info =
                getPersianDateInfo(
                    item.date
                );


            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.className =
                "date-card";


            button.dataset.date =
                item.date;


            if (
                item.date === today
            ) {

                button.classList.add(
                    "active"
                );

            }


            button.innerHTML = `

                <span class="date-weekday">
                    ${item.title}
                </span>

                <strong class="date-day">
                    ${info.day}
                </strong>

                <span class="date-month">
                    ${info.month}
                </span>

            `;


            button.addEventListener(
                "click",
                function () {

                    document
                        .querySelectorAll(
                            ".date-card"
                        )
                        .forEach(
                            function (card) {

                                card.classList.remove(
                                    "active"
                                );

                            }
                        );


                    button.classList.add(
                        "active"
                    );


                    selectedDate =
                        item.date;


                    loadMatchesForDate(
                        selectedDate
                    );

                }
            );


            dateNavigation.appendChild(
                button
            );

        }
    );

}


/* =================================================
   EXACT K LEAGUE 1
================================================= */

function isKLeague1(
    match
) {

    const leagueName =
        normalizeText(
            match.league?.name
        );


    const country =
        normalizeText(
            match.league?.country
        );


    const nameOK =
        K_LEAGUE_1_NAMES.some(
            function (name) {

                return (
                    leagueName ===
                    normalizeText(
                        name
                    )
                );

            }
        );


    const countryOK =
        K_LEAGUE_1_COUNTRIES.some(
            function (item) {

                return (
                    country ===
                    normalizeText(
                        item
                    )
                );

            }
        );


    return (
        nameOK &&
        countryOK
    );

}


/* =================================================
   NATIONAL
================================================= */

function isNationalCompetition(
    match
) {

    const leagueId =
        Number(
            match.league?.id
        );


    if (
        NATIONAL_LEAGUE_IDS.includes(
            leagueId
        )
    ) {

        return true;

    }


    const leagueName =
        normalizeText(
            match.league?.name
        );


    return NATIONAL_LEAGUE_NAMES.some(
        function (name) {

            return (
                leagueName ===
                normalizeText(
                    name
                )
            );

        }
    );

}


/* =================================================
   ASIA
================================================= */

function isAsiaCompetition(
    match
) {

    const leagueId =
        Number(
            match.league?.id
        );


    if (
        ASIA_LEAGUE_IDS.includes(
            leagueId
        )
    ) {

        return true;

    }


    /*
     * K League 1
     */

    if (
        isKLeague1(
            match
        )
    ) {

        return true;

    }


    return false;

}


/* =================================================
   EUROPE
================================================= */

function isEuropeCompetition(
    match
) {

    const leagueId =
        Number(
            match.league?.id
        );


    return EUROPE_LEAGUE_IDS.includes(
        leagueId
    );

}


/* =================================================
   FINAL CATEGORY
================================================= */

function getLeagueCategory(
    match
) {

    if (
        isAsiaCompetition(
            match
        )
    ) {

        return "asia";

    }


    if (
        isEuropeCompetition(
            match
        )
    ) {

        return "europe";

    }


    if (
        isNationalCompetition(
            match
        )
    ) {

        return "national";

    }


    return "other";

}


/* =================================================
   EXCLUDE UNWANTED COMPETITIONS
================================================= */

function isExcludedCompetition(
    match
) {

    const leagueName =
        normalizeText(
            match.league?.name
        );


    const excludedWords = [

        "u17",
        "u18",
        "u19",
        "u20",
        "u21",
        "u22",
        "u23",

        "women",
        "woman",

        "youth",
        "academy",

        "reserve",
        "reserves",

        "primavera",

        "juniors",

        "girls",

        "female",

        "friendlies clubs",
        "club friendlies",
        "friendly clubs"

    ];


    return excludedWords.some(
        function (word) {

            return leagueName.includes(
                word
            );

        }
    );

}


/* =================================================
   STATUS
================================================= */

function getMatchStatus(
    match
) {

    const short =
        match.fixture?.status?.short ||
        "";


    if (
        [
            "1H",
            "HT",
            "2H",
            "ET",
            "P",
            "LIVE"
        ].includes(short)
    ) {

        return "live";

    }


    if (
        [
            "FT",
            "AET",
            "PEN"
        ].includes(short)
    ) {

        return "finished";

    }


    return "upcoming";

}


/* =================================================
   STATUS TEXT
================================================= */

function getStatusText(
    match
) {

    const status =
        match.fixture?.status ||
        {};


    const short =
        status.short ||
        "";


    if (
        [
            "1H",
            "2H",
            "ET",
            "LIVE"
        ].includes(short)
    ) {

        return `🔴 دقیقه ${
            status.elapsed || 0
        }`;

    }


    if (
        short === "HT"
    ) {

        return "⏸️ بین دو نیمه";

    }


    if (
        [
            "FT",
            "AET",
            "PEN"
        ].includes(short)
    ) {

        return "✅ پایان بازی";

    }


    if (
        short === "PST"
    ) {

        return "⏸️ به تعویق افتاده";

    }


    if (
        short === "CANC"
    ) {

        return "❌ لغو شده";

    }


    return "🕐 پیش‌رو";

}


/* =================================================
   MATCH TIME
================================================= */

function getMatchTime(
    match
) {

    const timestamp =
        match.fixture?.timestamp;


    if (!timestamp) {

        return "-";

    }


    return new Intl.DateTimeFormat(
        "fa-IR",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: "Asia/Tehran"
        }
    ).format(
        new Date(
            timestamp * 1000
        )
    );

}


/* =================================================
   MATCH CARD
================================================= */

function createMatchCard(
    match
) {

    const card =
        document.createElement(
            "article"
        );


    const home =
        match.teams?.home ||
        {};

    const away =
        match.teams?.away ||
        {};

    const goals =
        match.goals ||
        {};

    const league =
        match.league ||
        {};

    const status =
        getMatchStatus(
            match
        );


    card.className =
        `live-card ${status}`;


    card.innerHTML = `

        <div class="live-card-top">

            <span class="live-league">

                ${
                    league.name ||
                    "مسابقه"
                }

            </span>


            <span class="live-status">

                ${getStatusText(match)}

            </span>

        </div>



        <div class="live-teams">


            <div class="live-team">

                ${
                    home.logo
                    ?
                    `
                    <img
                        src="${home.logo}"
                        alt=""
                        loading="lazy"
                    >
                    `
                    :
                    ""
                }


                <strong>

                    ${
                        home.name ||
                        "میزبان"
                    }

                </strong>

            </div>



            <div class="live-score">

                <span>

                    ${
                        goals.home ??
                        "-"
                    }

                </span>


                <b>:</b>


                <span>

                    ${
                        goals.away ??
                        "-"
                    }

                </span>

            </div>



            <div class="live-team">

                ${
                    away.logo
                    ?
                    `
                    <img
                        src="${away.logo}"
                        alt=""
                        loading="lazy"
                    >
                    `
                    :
                    ""
                }


                <strong>

                    ${
                        away.name ||
                        "مهمان"
                    }

                </strong>

            </div>


        </div>



        <div class="live-card-bottom">


            <span>

                شروع:
                ${getMatchTime(match)}

            </span>


            <button
                class="match-details-btn"
                type="button"
                data-fixture-id="${
                    match.fixture?.id || ""
                }"
            >
                جزئیات بازی
            </button>


        </div>

    `;


    const detailsButton =
        card.querySelector(
            ".match-details-btn"
        );


    detailsButton.addEventListener(
        "click",
        function () {

            const fixtureId =
                Number(
                    detailsButton.dataset
                        .fixtureId
                );


            if (
                fixtureId
            ) {

                loadMatchDetails(
                    fixtureId,
                    match
                );

            }

        }
    );


    return card;

}


/* =================================================
   DATE HEADER
================================================= */

function updateDateHeader(
    date
) {

    const today =
        getTehranToday();


    const yesterday =
        getDateWithOffset(-1);


    const info =
        getPersianDateInfo(
            date
        );


    if (
        date === today
    ) {

        selectedDateTitle.textContent =
            "بازی‌های امروز";

    } else if (
        date === yesterday
    ) {

        selectedDateTitle.textContent =
            "بازی‌های دیروز";

    } else {

        selectedDateTitle.textContent =
            "بازی‌های فردا";

    }


    liveDate.textContent =
        `تاریخ ${info.day} ${info.month}`;

}


/* =================================================
   RENDER MATCHES
================================================= */

function renderMatches() {

    liveContainer.innerHTML = "";


    const filtered =
        allMatches.filter(
            function (match) {

                const category =
                    getLeagueCategory(
                        match
                    );


                const status =
                    getMatchStatus(
                        match
                    );


                const categoryOK =
                    currentLeagueFilter ===
                    "all"
                    ||
                    category ===
                    currentLeagueFilter;


                const statusOK =
                    currentStatusFilter ===
                    "all"
                    ||
                    status ===
                    currentStatusFilter;


                return (
                    categoryOK &&
                    statusOK
                );

            }
        );


    if (
        filtered.length === 0
    ) {

        let categoryText =
            "همه";


        let statusText =
            "همه وضعیت‌ها";


        if (
            currentLeagueFilter === "asia"
        ) {

            categoryText =
                "آسیا";

        }


        if (
            currentLeagueFilter === "europe"
        ) {

            categoryText =
                "اروپا";

        }


        if (
            currentLeagueFilter === "national"
        ) {

            categoryText =
                "ملی";

        }


        if (
            currentStatusFilter === "live"
        ) {

            statusText =
                "در حال برگزاری";

        }


        if (
            currentStatusFilter === "upcoming"
        ) {

            statusText =
                "پیش‌رو";

        }


        if (
            currentStatusFilter === "finished"
        ) {

            statusText =
                "پایان‌یافته";

        }


        liveContainer.innerHTML = `

            <div class="live-empty">

                برای این تاریخ،
                در «${categoryText}»
                و وضعیت «${statusText}»
                بازی‌ای پیدا نشد.

            </div>

        `;


        return;

    }


    filtered.sort(
        function (a, b) {

            const priority = {

                live: 0,
                upcoming: 1,
                finished: 2

            };


            return (
                priority[
                    getMatchStatus(a)
                ]
                -
                priority[
                    getMatchStatus(b)
                ]
            );

        }
    );


    filtered.forEach(
        function (match) {

            liveContainer.appendChild(
                createMatchCard(
                    match
                )
            );

        }
    );

}


/* =================================================
   API ERROR
================================================= */

function getAPIErrorMessage(
    data
) {

    if (
        !data?.errors
    ) {

        return "";

    }


    if (
        typeof data.errors ===
        "string"
    ) {

        return data.errors;

    }


    return Object.entries(
        data.errors
    )
        .map(
            function ([key, value]) {

                return `${key}: ${value}`;

            }
        )
        .join("\n");

}


/* =================================================
   LOAD ONE DAY
================================================= */

async function loadMatchesForDate(
    date
) {

    if (
        isLoading
    ) {

        return;

    }


    isLoading = true;


    selectedDate =
        date;


    updateDateHeader(
        date
    );


    liveContainer.innerHTML = `

        <div class="live-loading">

            در حال دریافت بازی‌های این روز...

        </div>

    `;


    try {

        /*
         * همه بازی‌های همان روز را می‌گیریم.
         *
         * سپس فقط لیگ‌های مجاز را
         * در سمت سایت نگه می‌داریم.
         */

        const requestURL =
            `${API_URL}` +
            `?date=${date}` +
            `&timezone=Asia/Tehran`;


        const response =
            await fetch(
                requestURL,
                {
                    method: "GET",

                    headers: {

                        "x-apisports-key":
                            API_KEY,

                        "Accept":
                            "application/json"

                    }

                }
            );


        if (
            !response.ok
        ) {

            throw new Error(
                `HTTP ${response.status}`
            );

        }


        const data =
            await response.json();


        const apiError =
            getAPIErrorMessage(
                data
            );


        if (
            apiError
        ) {

            liveContainer.innerHTML = `

                <div class="live-empty">

                    <strong>
                        API اجازه دریافت این تاریخ را نداد.
                    </strong>

                    <br><br>

                    ${apiError}

                </div>

            `;


            allMatches = [];

            return;

        }


        const responseMatches =
            Array.isArray(
                data.response
            )
                ? data.response
                : [];


        /*
         * اول مسابقات نامناسب را حذف می‌کنیم،
         * بعد فقط whitelist خودمان را قبول می‌کنیم.
         */

        allMatches =
            responseMatches.filter(
                function (match) {

                    if (
                        isExcludedCompetition(
                            match
                        )
                    ) {

                        return false;

                    }


                    return (
                        getLeagueCategory(
                            match
                        ) !== "other"
                    );

                }
            );


        if (
            responseMatches.length === 0
        ) {

            liveContainer.innerHTML = `

                <div class="live-empty">

                    برای این تاریخ
                    هیچ مسابقه‌ای از API دریافت نشد.

                </div>

            `;


            return;

        }


        if (
            allMatches.length === 0
        ) {

            liveContainer.innerHTML = `

                <div class="live-empty">

                    برای این تاریخ
                    از لیگ‌های انتخاب‌شده
                    بازی‌ای پیدا نشد.

                </div>

            `;


            return;

        }


        renderMatches();


    } catch (error) {

        console.error(
            "API-Football Error:",
            error
        );


        allMatches = [];


        liveContainer.innerHTML = `

            <div class="live-empty">

                <strong>
                    خطا در اتصال به API
                </strong>

                <br><br>

                ${error.message}

            </div>

        `;

    } finally {

        isLoading = false;

    }

}


/* =================================================
   DETAILS MODAL
================================================= */

function openDetailsModal() {

    detailsOverlay.classList.add(
        "active"
    );


    document.body.classList.add(
        "modal-open"
    );

}


function closeDetailsModal() {

    detailsOverlay.classList.remove(
        "active"
    );


    document.body.classList.remove(
        "modal-open"
    );

}


closeDetailsButton.addEventListener(
    "click",
    closeDetailsModal
);


detailsOverlay.addEventListener(
    "click",
    function (event) {

        if (
            event.target ===
            detailsOverlay
        ) {

            closeDetailsModal();

        }

    }
);


document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            closeDetailsModal();

        }

    }
);


/* =================================================
   DETAILS HELPERS
================================================= */

async function fetchEvents(
    fixtureId
) {

    const response =
        await fetch(
            `${EVENTS_URL}?fixture=${fixtureId}`,
            {
                headers: {

                    "x-apisports-key":
                        API_KEY,

                    "Accept":
                        "application/json"

                }

            }
        );


    if (
        !response.ok
    ) {

        throw new Error(
            `Events HTTP ${response.status}`
        );

    }


    const data =
        await response.json();


    const error =
        getAPIErrorMessage(
            data
        );


    if (
        error
    ) {

        throw new Error(
            error
        );

    }


    return Array.isArray(
        data.response
    )
        ? data.response
        : [];

}


async function fetchLineups(
    fixtureId
) {

    const response =
        await fetch(
            `${LINEUPS_URL}?fixture=${fixtureId}`,
            {
                headers: {

                    "x-apisports-key":
                        API_KEY,

                    "Accept":
                        "application/json"

                }

            }
        );


    if (
        !response.ok
    ) {

        throw new Error(
            `Lineups HTTP ${response.status}`
        );

    }


    const data =
        await response.json();


    const error =
        getAPIErrorMessage(
            data
        );


    if (
        error
    ) {

        throw new Error(
            error
        );

    }


    return Array.isArray(
        data.response
    )
        ? data.response
        : [];

}


async function fetchStatistics(
    fixtureId
) {

    const response =
        await fetch(
            `${STATS_URL}?fixture=${fixtureId}`,
            {
                headers: {

                    "x-apisports-key":
                        API_KEY,

                    "Accept":
                        "application/json"

                }

            }
        );


    if (
        !response.ok
    ) {

        throw new Error(
            `Statistics HTTP ${response.status}`
        );

    }


    const data =
        await response.json();


    const error =
        getAPIErrorMessage(
            data
        );


    if (
        error
    ) {

        throw new Error(
            error
        );

    }


    return Array.isArray(
        data.response
    )
        ? data.response
        : [];

}


/* =================================================
   DETAILS - ONLY AFTER CLICK
================================================= */

async function loadMatchDetails(
    fixtureId,
    basicMatch
) {

    if (
        detailsLoading
    ) {

        return;

    }


    detailsLoading = true;


    detailsTitle.textContent =
        `${
            basicMatch.teams?.home?.name ||
            "میزبان"
        } -
        ${
            basicMatch.teams?.away?.name ||
            "مهمان"
        }`;


    detailsContent.innerHTML = `

        <div class="details-loading">

            در حال دریافت جزئیات بازی...

        </div>

    `;


    openDetailsModal();


    try {

        const results =
            await Promise.allSettled([

                fetchEvents(
                    fixtureId
                ),

                fetchLineups(
                    fixtureId
                ),

                fetchStatistics(
                    fixtureId
                )

            ]);


        const events =
            results[0].status ===
            "fulfilled"
                ? results[0].value
                : [];

        const lineups =
            results[1].status ===
            "fulfilled"
                ? results[1].value
                : [];

        const statistics =
            results[2].status ===
            "fulfilled"
                ? results[2].value
                : [];


        renderMatchDetails(
            basicMatch,
            events,
            lineups,
            statistics
        );


    } catch (error) {

        console.error(
            "Details Error:",
            error
        );


        detailsContent.innerHTML = `

            <div class="details-error">

                دریافت جزئیات بازی با خطا مواجه شد.

                <br><br>

                ${error.message}

            </div>

        `;

    } finally {

        detailsLoading = false;

    }

}


/* =================================================
   EVENT ICON
================================================= */

function getEventIcon(
    event
) {

    const type =
        normalizeText(
            event.type
        );


    const detail =
        normalizeText(
            event.detail
        );


    if (
        type === "goal"
    ) {

        return "⚽";

    }


    if (
        type === "card"
    ) {

        if (
            detail.includes(
                "red"
            )
        ) {

            return "🟥";

        }


        return "🟨";

    }


    if (
        type === "subst"
    ) {

        return "🔄";

    }


    return "•";

}


/* =================================================
   EVENT MINUTE
================================================= */

function getEventMinute(
    event
) {

    const time =
        event.time ||
        {};


    if (
        time.extra
    ) {

        return `${time.elapsed}+${time.extra}'`;

    }


    if (
        time.elapsed !==
        undefined
    ) {

        return `${time.elapsed}'`;

    }


    return "-";

}


/* =================================================
   EVENT DESCRIPTION
================================================= */

function getEventDescription(
    event
) {

    const type =
        normalizeText(
            event.type
        );


    const player =
        event.player?.name ||
        "بازیکن";


    const detail =
        event.detail ||
        "";


    const assist =
        event.assist?.name;


    if (
        type === "goal" &&
        assist
    ) {

        return `
            ${detail} -
            ${player}
            <span class="event-assist">
                (پاس گل: ${assist})
            </span>
        `;

    }


    if (
        type === "goal"
    ) {

        return `
            ${detail} -
            ${player}
        `;

    }


    if (
        type === "card"
    ) {

        return `
            ${detail} -
            ${player}
        `;

    }


    if (
        type === "subst"
    ) {

        return `
            تعویض:
            ${player}
        `;

    }


    return detail || player;

}


/* =================================================
   EVENTS RENDER
================================================= */

function renderEvents(
    events
) {

    if (
        !events.length
    ) {

        return `

            <div class="details-empty">

                هنوز رویدادی برای این بازی ثبت نشده است.

            </div>

        `;

    }


    return `

        <div class="match-timeline">

            ${
                events.map(
                    function (event) {

                        return `

                            <div class="timeline-item">

                                <span class="timeline-minute">

                                    ${getEventMinute(event)}

                                </span>


                                <span class="timeline-icon">

                                    ${getEventIcon(event)}

                                </span>


                                <div class="timeline-text">

                                    ${getEventDescription(event)}

                                </div>

                            </div>

                        `;

                    }
                ).join("")
            }

        </div>

    `;

}


/* =================================================
   STATISTIC VALUE
================================================= */

function getStatisticValue(
    statistics,
    type
) {

    const item =
        statistics.find(
            function (stat) {

                return (
                    stat.type ===
                    type
                );

            }
        );


    return (
        item?.value ??
        "-"
    );

}


/* =================================================
   STATISTICS RENDER
================================================= */

function renderStatistics(
    statistics
) {

    if (
        !statistics ||
        statistics.length < 2
    ) {

        return `

            <div class="details-empty">

                آمار این بازی در دسترس نیست.

            </div>

        `;

    }


    const home =
        statistics[0]?.statistics ||
        [];


    const away =
        statistics[1]?.statistics ||
        [];


    const types = [

        "Ball Possession",
        "Total Shots",
        "Shots on Goal",
        "Shots off Goal",
        "Blocked Shots",
        "Corner Kicks",
        "Offsides",
        "Fouls",
        "Total passes",
        "Passes accurate"

    ];


    return `

        <div class="stats-table">

            <div class="stats-team-row">

                <strong>

                    ${
                        statistics[0]?.team?.name ||
                        "میزبان"
                    }

                </strong>


                <strong>
                    شاخص
                </strong>


                <strong>

                    ${
                        statistics[1]?.team?.name ||
                        "مهمان"
                    }

                </strong>

            </div>


            ${
                types.map(
                    function (type) {

                        return `

                            <div class="stats-row">

                                <span>

                                    ${
                                        getStatisticValue(
                                            home,
                                            type
                                        )
                                    }

                                </span>


                                <span>

                                    ${type}

                                </span>


                                <span>

                                    ${
                                        getStatisticValue(
                                            away,
                                            type
                                        )
                                    }

                                </span>

                            </div>

                        `;

                    }
                ).join("")
            }

        </div>

    `;

}


/* =================================================
   LINEUPS RENDER
================================================= */

function renderLineups(
    lineups
) {

    if (
        !lineups ||
        lineups.length < 2
    ) {

        return `

            <div class="details-empty">

                ترکیب بازی هنوز منتشر نشده است.

            </div>

        `;

    }


    return `

        <div class="lineups-grid">

            ${
                lineups.map(
                    function (team) {

                        const starters =
                            team.startXI ||
                            [];

                        const substitutes =
                            team.substitutes ||
                            [];


                        return `

                            <div class="lineup-team">

                                <h4>

                                    ${
                                        team.team?.name ||
                                        "تیم"
                                    }

                                </h4>


                                ${
                                    team.formation
                                    ?
                                    `
                                    <div class="formation">

                                        سیستم:
                                        ${team.formation}

                                    </div>
                                    `
                                    :
                                    ""
                                }


                                <h5>
                                    ترکیب اصلی
                                </h5>


                                <div class="lineup-list">

                                    ${
                                        starters.map(
                                            function (item) {

                                                return `

                                                    <div class="lineup-player">

                                                        <span>

                                                            ${
                                                                item.player?.number ??
                                                                ""
                                                            }

                                                        </span>


                                                        <strong>

                                                            ${
                                                                item.player?.name ||
                                                                "بازیکن"
                                                            }

                                                        </strong>

                                                    </div>

                                                `;

                                            }
                                        ).join("")
                                    }

                                </div>


                                ${
                                    substitutes.length
                                    ?
                                    `

                                    <h5>
                                        نیمکت
                                    </h5>


                                    <div class="lineup-list">

                                        ${
                                            substitutes.map(
                                                function (item) {

                                                    return `

                                                        <div class="lineup-player">

                                                            <span>

                                                                ${
                                                                    item.player?.number ??
                                                                    ""
                                                                }

                                                            </span>


                                                            <strong>

                                                                ${
                                                                    item.player?.name ||
                                                                    "بازیکن"
                                                                }

                                                            </strong>

                                                        </div>

                                                    `;

                                                }
                                            ).join("")
                                        }

                                    </div>

                                    `
                                    :
                                    ""
                                }

                            </div>

                        `;

                    }
                ).join("")
            }

        </div>

    `;

}


/* =================================================
   FULL DETAILS
================================================= */

function renderMatchDetails(
    basicMatch,
    events,
    lineups,
    statistics
) {

    const home =
        basicMatch.teams?.home ||
        {};


    const away =
        basicMatch.teams?.away ||
        {};


    const goals =
        basicMatch.goals ||
        {};


    const status =
        basicMatch.fixture?.status ||
        {};


    detailsTitle.textContent =
        `${home.name || "میزبان"} - ${away.name || "مهمان"}`;


    detailsContent.innerHTML = `

        <div class="details-match-header">


            <div class="details-team">

                ${
                    home.logo
                    ?
                    `
                    <img
                        src="${home.logo}"
                        alt=""
                    >
                    `
                    :
                    ""
                }


                <strong>

                    ${
                        home.name ||
                        "میزبان"
                    }

                </strong>

            </div>



            <div class="details-score">

                <span>

                    ${
                        goals.home ??
                        "-"
                    }

                </span>


                <b>:</b>


                <span>

                    ${
                        goals.away ??
                        "-"
                    }

                </span>


                <small>

                    ${
                        status.long ||
                        ""
                    }

                </small>

            </div>



            <div class="details-team">

                ${
                    away.logo
                    ?
                    `
                    <img
                        src="${away.logo}"
                        alt=""
                    >
                    `
                    :
                    ""
                }


                <strong>

                    ${
                        away.name ||
                        "مهمان"
                    }

                </strong>

            </div>


        </div>



        <section class="details-section">

            <h3>
                ⏱ لحظات بازی
            </h3>

            ${renderEvents(events)}

        </section>



        <section class="details-section">

            <h3>
                📊 آمار بازی
            </h3>

            ${renderStatistics(
                statistics
            )}

        </section>



        <section class="details-section">

            <h3>
                👥 ترکیب تیم‌ها
            </h3>

            ${renderLineups(
                lineups
            )}

        </section>

    `;

}


/* =================================================
   FILTER BUTTONS
================================================= */

leagueButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                leagueButtons.forEach(
                    function (item) {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                currentLeagueFilter =
                    button.dataset
                        .leagueFilter;


                renderMatches();

            }
        );

    }
);


statusButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                statusButtons.forEach(
                    function (item) {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                currentStatusFilter =
                    button.dataset
                        .statusFilter;


                renderMatches();

            }
        );

    }
);


/* =================================================
   REFRESH
================================================= */

refreshButton.addEventListener(
    "click",
    function () {

        if (
            selectedDate
        ) {

            loadMatchesForDate(
                selectedDate
            );

        }

    }
);


/* =================================================
   START
================================================= */

selectedDate =
    getTehranToday();


buildDateNavigation();


loadMatchesForDate(
    selectedDate
);