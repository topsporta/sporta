function showTable(league) {

    let title = document.querySelector(".standings h2");
    let body = document.querySelector(".standings table");


    if (league === "laliga") {

        title.innerHTML = "لالیگا";

        body.innerHTML = `
        <tr>
            <th>رتبه</th>
            <th>تیم</th>
            <th>بازی</th>
            <th>امتیاز</th>
        </tr>

        <tr>
            <td>1</td>
            <td>Real Madrid</td>
            <td>10</td>
            <td>28</td>
        </tr>

        <tr>
            <td>2</td>
            <td>Barcelona</td>
            <td>10</td>
            <td>25</td>
        </tr>
        `;
    }



    if (league === "bundesliga") {

        title.innerHTML = "بوندسلیگا";

        body.innerHTML = `
        <tr>
            <th>رتبه</th>
            <th>تیم</th>
            <th>بازی</th>
            <th>امتیاز</th>
        </tr>

        <tr>
            <td>1</td>
            <td>Bayern Munich</td>
            <td>10</td>
            <td>27</td>
        </tr>
        `;
    }



    if (league === "seriea") {

        title.innerHTML = "سری آ ایتالیا";

        body.innerHTML = `
        <tr>
            <th>رتبه</th>
            <th>تیم</th>
            <th>بازی</th>
            <th>امتیاز</th>
        </tr>

        <tr>
            <td>1</td>
            <td>Inter Milan</td>
            <td>10</td>
            <td>26</td>
        </tr>

        <tr>
            <td>2</td>
            <td>Juventus</td>
            <td>10</td>
            <td>23</td>
        </tr>
        `;
    }


    if (league === "ligue1") {

        title.innerHTML = "لیگ ۱ فرانسه";

        body.innerHTML = `
        <tr>
            <th>رتبه</th>
            <th>تیم</th>
            <th>بازی</th>
            <th>امتیاز</th>
        </tr>

        <tr>
            <td>1</td>
            <td>PSG</td>
            <td>10</td>
            <td>27</td>
        </tr>
        `;
    }


    if (league === "iran") {

        title.innerHTML = "لیگ برتر خلیج فارس";

        body.innerHTML = `
        <tr>
            <th>رتبه</th>
            <th>تیم</th>
            <th>بازی</th>
            <th>امتیاز</th>
        </tr>

        <tr>
            <td>1</td>
            <td>تیم اول</td>
            <td>10</td>
            <td>22</td>
        </tr>
        `;
    }


    if (league === "azadegan") {

        title.innerHTML = "لیگ آزادگان";

        body.innerHTML = `
        <tr>
            <th>رتبه</th>
            <th>تیم</th>
            <th>بازی</th>
            <th>امتیاز</th>
        </tr>

        <tr>
            <td>1</td>
            <td>تیم اول</td>
            <td>10</td>
            <td>20</td>
        </tr>
        `;
    }



if (league === "ligue2") {

    title.innerHTML = "لیگ ۲ فرانسه";

    body.innerHTML = `
    <tr>
        <th>رتبه</th>
        <th>تیم</th>
        <th>بازی</th>
        <th>امتیاز</th>
    </tr>

    <tr>
        <td>1</td>
        <td>Auxerre</td>
        <td>10</td>
        <td>24</td>
    </tr>

    <tr>
        <td>2</td>
        <td>Saint-Étienne</td>
        <td>10</td>
        <td>21</td>
    </tr>
    `;
}


}