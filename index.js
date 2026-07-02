let products = [];

function extractBrandStyleId(html) {
    const match = html.match(/Brand style ID\s*([\w-]+)/i);
    return match ? match[1] : null;
}

// 현재 열린 페이지에서 URL 수집
function collectProductUrls() {
    return [...document.querySelectorAll('a[href*="/shopping/men/item/"]')]
        .map(a => a.href);
}

async function fetchDetail(url) {
    try {
        const res = await fetch(url);
        const html = await res.text();

        return {
        url,
        brandStyleId: extractBrandStyleId(html)
        };
    } catch (err) {
        return {
        url,
        brandStyleId: null
        };
    }
}

function renderRow(index, data) {
    const tbody = document.getElementById("resultBody");

    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${index + 1}</td>
        <td><a href="${data.url}" target="_blank">링크</a></td>
        <td>${data.brandStyleId || "NOT FOUND"}</td>
    `;

    tbody.appendChild(tr);
}

async function startCrawler() {
    const statusText = document.getElementById("statusText");
    statusText.innerText = "URL 수집 중...";

    const urls = collectProductUrls();
    products = urls.map(url => ({ url }));

    statusText.innerText = `총 ${urls.length}개 수집 완료. 크롤링 시작`;

    for (let i = 0; i < products.length; i++) {
        statusText.innerText = `진행 중: ${i + 1}/${products.length}`;

        const data = await fetchDetail(products[i].url);
        renderRow(i, data);
    }

    statusText.innerText = "완료";
}

document.getElementById("startBtn").addEventListener("click", startCrawler);