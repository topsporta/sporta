/* =================================================
   SPORTA WATCH PAGE
================================================= */


/* =========================
   API
========================= */

const API_KEY = "96f8e3abaecf9897d044ef7a693c9f6f";

const API_URL =
    "https://v3.football.api-sports.io/fixtures";


/* =========================
   URL PARAMETER
========================= */

const params =
    new URLSearchParams(
        window.location.search
    );


const fixtureId =
    params.get("match");


/* =========================
   ELEMENTS
========================= */

const watchLeague =
    document.getElementById(
        "watchLeague"
    );

const homeTeamName =
    document.getElementById(
        "homeTeamName"
    );

const awayTeamName =
    document.getElementById(
        "awayTeamName"
    );

const homeTeamLogo =
    document.getElementById(
        "homeTeamLogo"
    );

const awayTeamLogo =
    document.getElementById(
        "awayTeamLogo"
    );

const homeScore =
    document.getElementById(
        "homeScore"
    );

const awayScore =
    document.getElementById(
        "awayScore"
    );

const watchStatus =
    document.getElementById(
        "watchStatus"
    );

const watchTime =
    document.getElementById(
        "watchTime"
    );

const infoLeague =
    document.getElementById(
        "infoLeague"
    );

const infoCountry =
    document.getElementById(
        "infoCountry"
    );

const infoTime =
    document.getElementById(
        "infoTime"
    );

const infoBroadcast =
    document.getElementById(
        "infoBroadcast"
    );


/* =========================
   CHECK MATCH ID
========================= */

if (!fixtureId) {

    showError(
        "شناسه بازی پیدا نشد."
    );

} else {

    loadMatch();

}


/* =========================
   LOAD MATCH
========================= */

async function loadMatch() {

    watchLeague.textContent =
        "در حال دریافت اطلاعات بازی...";


    try {

        const response =
            await fetch(
                `${API_URL}?id=${fixtureId}`,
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


        if (!response.ok) {

            throw new Error(
                `HTTP ${response.status}`
            );

        }


        const data =
            await response.json();


        if (
            data.errors &&
            Object.keys(
                data.errors
            ).length > 0
        ) {

            throw new Error(
                JSON.stringify(
                    data.errors
                )
            );

        }


        const match =
            data.response?.[0];


        if (!match) {

            throw new Error(
                "اطلاعات بازی پیدا نشد."
            );

        }


        renderMatch(
            match
        );


    } catch (error) {

        console.error(
            "Watch Error:",
            error
        );


        showError(
            "دریافت اطلاعات بازی با خطا مواجه شد."
        );

    }

}


/* =========================
   RENDER MATCH
========================= */

function renderMatch(
    match
) {

    const home =
        match.teams?.home ||
        {};

    const away =
        match.teams?.away ||
        {};

    const league =
        match.league ||
        {};

    const fixture =
        match.fixture ||
        {};

    const goals =
        match.goals ||
        {};

    const status =
        fixture.status ||
        {};


    /* =========================
       TEAMS
    ========================== */

    homeTeamName.textContent =
        home.name ||
        "میزبان";


    awayTeamName.textContent =
        away.name ||
        "مهمان";


    if (
        home.logo
    ) {

        homeTeamLogo.src =
            home.logo;

    }


    if (
        away.logo
    ) {

        awayTeamLogo.src =
            away.logo;

    }


    /* =========================
       LEAGUE
    ========================== */

    watchLeague.textContent =
        league.name ||
        "مسابقه";


    infoLeague.textContent =
        league.name ||
        "-";


    infoCountry.textContent =
        league.country ||
        "-";


    /* =========================
       SCORE
    ========================== */

    homeScore.textContent =
        goals.home ??
        "-";


    awayScore.textContent =
        goals.away ??
        "-";


    /* =========================
       STATUS
    ========================== */

    watchStatus.textContent =
        getStatusText(
            status
        );


    /* =========================
       TIME
    ========================== */

    const timestamp =
        fixture.timestamp;


    if (
        timestamp
    ) {

        const time =
            new Intl.DateTimeFormat(
                "fa-IR",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                    timeZone:
                        "Asia/Tehran"
                }
            ).format(
                new Date(
                    timestamp * 1000
                )
            );


        watchTime.textContent =
            time;


        infoTime.textContent =
            time;

    }

}


/* =========================
   STATUS
========================= */

function getStatusText(
    status
) {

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

        return "🔴 در حال برگزاری";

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

        return "✅ پایان یافته";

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


/* =========================
   ERROR
========================= */

function showError(
    message
) {

    watchLeague.textContent =
        message;


    infoLeague.textContent =
        "-";


    infoCountry.textContent =
        "-";


    infoTime.textContent =
        "-";


    watchStatus.textContent =
        "خطا";

}