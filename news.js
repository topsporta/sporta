const tabs = document.querySelectorAll(".news-tab");
const panels = document.querySelectorAll(".news-panel");


/* ================================
   تغییر بخش اخبار
================================ */

function showNewsSection(sectionName) {

    tabs.forEach(function (tab) {

        tab.classList.remove("active");

        if (tab.dataset.section === sectionName) {
            tab.classList.add("active");
        }

    });


    panels.forEach(function (panel) {

        panel.classList.remove("active");

    });


    const selectedPanel =
        document.getElementById(sectionName);


    if (selectedPanel) {
        selectedPanel.classList.add("active");
    }

}


/* ================================
   کلیک روی کادرها
================================ */

tabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        showNewsSection(
            tab.dataset.section
        );

    });

});


/* ================================
   GNEWS
================================ */

const GNEWS_API_KEY =
    "d7e57e6faa3cd7111d2995a767a5d7fb";


const NEWS_PER_PAGE = 10;

const MAX_PAGES = 3;

let currentPage = 1;

let totalLoadedNews = 0;


const worldNewsContainer =
    document.getElementById(
        "worldNews"
    );


const loadMoreButton =
    document.getElementById(
        "loadMoreNews"
    );


/* ================================
   دریافت یک صفحه اخبار
================================ */

async function fetchWorldNews(page) {

    const url =
        "https://gnews.io/api/v4/search" +
        "?q=football" +
        "&lang=en" +
        "&max=" +
        NEWS_PER_PAGE +
        "&page=" +
        page +
        "&sortby=publishedAt" +
        "&apikey=" +
        GNEWS_API_KEY;


    const response =
        await fetch(url);


    if (!response.ok) {

        throw new Error(
            "GNews request failed: " +
            response.status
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


    return data;

}


/* ================================
   ساخت کارت خبر
================================ */

function createNewsCard(
    article,
    index
) {

    const card =
        document.createElement(
            "article"
        );


    /*
     * اولین خبر کلی بزرگ
     */

    if (
        index === 0 &&
        totalLoadedNews === 0
    ) {

        card.className =
            "news-card main-news-card";

    } else {

        card.className =
            "news-card small-news-card";

    }


    let imageHTML = "";


    if (
        article.image
    ) {

        imageHTML = `
            <img
                src="${article.image}"
                alt=""
                loading="lazy"
            >
        `;

    }


    card.innerHTML = `

        ${imageHTML}

        <div class="news-card-content">

            <span class="news-source">

                ${article.source?.name || ""}

            </span>


            <h3>

                ${article.title || "بدون عنوان"}

            </h3>


            ${
                totalLoadedNews === 0 &&
                index === 0
                ?
                `
                <p>
                    ${article.description || ""}
                </p>
                `
                :
                ""
            }


            <a
                href="${article.url}"
                target="_blank"
                rel="noopener noreferrer"
            >
                مطالعه خبر
            </a>

        </div>

    `;


    return card;

}


/* ================================
   دریافت اولین ۱۰ خبر
================================ */

async function loadFirstNews() {

    if (
        !worldNewsContainer
    ) {

        return;

    }


    worldNewsContainer.innerHTML = `

        <div class="empty-news">

            در حال دریافت جدیدترین اخبار جهان...

        </div>

    `;


    if (
        loadMoreButton
    ) {

        loadMoreButton.disabled = true;

    }


    try {

        currentPage = 1;

        totalLoadedNews = 0;


        const data =
            await fetchWorldNews(
                currentPage
            );


        const articles =
            Array.isArray(
                data.articles
            )
                ?
                data.articles
                :
                [];


        worldNewsContainer.innerHTML = "";


        if (
            articles.length === 0
        ) {

            worldNewsContainer.innerHTML = `

                <div class="empty-news">

                    خبری برای نمایش پیدا نشد.

                </div>

            `;


            return;

        }


        articles.forEach(
            function (
                article,
                index
            ) {

                const card =
                    createNewsCard(
                        article,
                        index
                    );


                worldNewsContainer.appendChild(
                    card
                );

            }
        );


        totalLoadedNews =
            articles.length;


        /*
         * اگر کمتر از ۱۰ خبر بود،
         * خبر بیشتری وجود ندارد.
         */

        if (
            articles.length <
            NEWS_PER_PAGE
        ) {

            if (
                loadMoreButton
            ) {

                loadMoreButton.style.display =
                    "none";

            }

        } else {

            if (
                loadMoreButton
            ) {

                loadMoreButton.style.display =
                    "block";

                loadMoreButton.disabled =
                    false;

            }

        }


    } catch (error) {

        console.error(
            "GNews Error:",
            error
        );


        worldNewsContainer.innerHTML = `

            <div class="empty-news">

                دریافت اخبار جهان با خطا مواجه شد.

            </div>

        `;

    }

}


/* ================================
   نمایش ۱۰ خبر بعدی
================================ */

async function loadMoreNews() {

    if (
        currentPage >= MAX_PAGES
    ) {

        if (
            loadMoreButton
        ) {

            loadMoreButton.style.display =
                "none";

        }

        return;

    }


    currentPage++;


    if (
        loadMoreButton
    ) {

        loadMoreButton.disabled =
            true;

        loadMoreButton.textContent =
            "در حال دریافت...";

    }


    try {

        const data =
            await fetchWorldNews(
                currentPage
            );


        const articles =
            Array.isArray(
                data.articles
            )
                ?
                data.articles
                :
                [];


        if (
            articles.length === 0
        ) {

            if (
                loadMoreButton
            ) {

                loadMoreButton.style.display =
                    "none";

            }

            return;

        }


        articles.forEach(
            function (
                article
            ) {

                const card =
                    createNewsCard(
                        article,
                        -1
                    );


                worldNewsContainer.appendChild(
                    card
                );

            }
        );


        totalLoadedNews +=
            articles.length;


        /*
         * بعد از صفحه سوم
         * دکمه حذف می‌شود.
         */

        if (
            currentPage >=
            MAX_PAGES
            ||
            articles.length <
            NEWS_PER_PAGE
        ) {

            if (
                loadMoreButton
            ) {

                loadMoreButton.style.display =
                    "none";

            }

        } else {

            loadMoreButton.disabled =
                false;

            loadMoreButton.textContent =
                "نمایش اخبار بیشتر";

        }


    } catch (error) {

        console.error(
            "GNews Load More Error:",
            error
        );


        /*
         * اگر درخواست صفحه جدید
         * خطا داد، شماره صفحه
         * را به حالت قبلی برگردان.
         */

        currentPage--;


        if (
            loadMoreButton
        ) {

            loadMoreButton.disabled =
                false;

            loadMoreButton.textContent =
                "نمایش اخبار بیشتر";

        }

    }

}


/* ================================
   دکمه نمایش بیشتر
================================ */

if (
    loadMoreButton
) {

    loadMoreButton.addEventListener(
        "click",
        loadMoreNews
    );

}


/* ================================
   شروع
================================ */

loadFirstNews();