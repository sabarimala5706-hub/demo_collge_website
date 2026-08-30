// ================================
// LOAD HEADER
// ================================

const isCommitteeFolder = window.location.pathname.includes("/committee/");

const rootPath = isCommitteeFolder ? "../" : "./";

fetch(rootPath + "header.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Header not found");
        }

        return response.text();
    })
    .then(data => {

        const header = document.getElementById("header");

        if (header) {
            header.innerHTML = data;
        }

    })
    .catch(error => {
        console.error("Header Error:", error);
    });


// ================================
// LOAD FOOTER
// ================================

fetch(rootPath + "footer.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Footer not found");
        }

        return response.text();
    })
    .then(data => {

        const footer = document.getElementById("footer");

        if (footer) {
            footer.innerHTML = data;
        }

    })
    .catch(error => {
        console.error("Footer Error:", error);
    });