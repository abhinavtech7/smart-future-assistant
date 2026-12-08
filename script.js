
/* ==========================================
   SMART LEARN X - SMART FUTURE ASSISTANT
   Created By: Abhinav
   Main JavaScript File
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. CURRENT YEAR
    const yearElements = document.querySelectorAll("#currentYear");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    // 2. DARK MODE / LIGHT MODE
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {

        const savedTheme = localStorage.getItem("lifewiseTheme");

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        }

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            const currentTheme =
                document.body.classList.contains("light-mode")
                    ? "light"
                    : "dark";

            localStorage.setItem("lifewiseTheme", currentTheme);

        });
    }


    // 3. WEBSITE SEARCH
    const searchInput = document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value
                .trim()
                .toLowerCase();

            const cards = document.querySelectorAll(".feature-card");

            cards.forEach(function (card) {

                const cardText = card.textContent.toLowerCase();

                card.style.display =
                    cardText.includes(searchText) ? "" : "none";

            });

        });
    }


    // 4. EDUCATION PAGE
    const classSelect = document.getElementById("classSelect");
    const subjectSelect = document.getElementById("subjectSelect");
    const chapterSelect = document.getElementById("chapterSelect");
    const languageSelect = document.getElementById("languageSelect");
    const notesContainer = document.getElementById("notesContainer");


    // Create dropdown options
    function setOptions(select, items, placeholder) {

        if (!select) return;

        select.innerHTML = "";

        const firstOption = document.createElement("option");

        firstOption.value = "";
        firstOption.textContent = placeholder;

        select.appendChild(firstOption);

        items.forEach(function (item) {

            const option = document.createElement("option");

            option.value = item;
            option.textContent = item;

            select.appendChild(option);

        });
    }


    // Display education messages
    function showMessage(message) {

        if (notesContainer) {
            notesContainer.textContent = message;
        }
    }


    if (
        classSelect &&
        subjectSelect &&
        chapterSelect &&
        languageSelect &&
        notesContainer
    ) {

        if (typeof LIFEWISE_NOTES === "undefined") {

            showMessage(
                "Notes database not found. Please check notes.js loading."
            );

        } else {

            // Load available classes
            const classes = getLifewiseClasses();

            setOptions(
                classSelect,
                classes,
                "Choose Class"
            );


            // CLASS CHANGE
            classSelect.addEventListener("change", function () {

                const classNo = classSelect.value;

                setOptions(
                    subjectSelect,
                    [],
                    "Choose Subject"
                );

                setOptions(
                    chapterSelect,
                    [],
                    "Choose Chapter"
                );

                showMessage("Please select a subject.");

                if (!classNo) return;

                const subjects = getLifewiseSubjects(classNo);

                setOptions(
                    subjectSelect,
                    subjects,
                    "Choose Subject"
                );

            });


            // SUBJECT CHANGE
            subjectSelect.addEventListener("change", function () {

                const classNo = classSelect.value;
                const subject = subjectSelect.value;

                setOptions(
                    chapterSelect,
                    [],
                    "Choose Chapter"
                );

                showMessage("Please select a chapter.");

                if (!classNo || !subject) return;

                const chapters = getLifewiseChapters(
                    classNo,
                    subject
                );

                setOptions(
                    chapterSelect,
                    chapters,
                    "Choose Chapter"
                );

            });


            // CHAPTER CHANGE
            chapterSelect.addEventListener("change", function () {

                const classNo = classSelect.value;
                const subject = subjectSelect.value;
                const chapter = chapterSelect.value;
                const language = languageSelect.value || "both";

                if (!classNo || !subject || !chapter) {

                    showMessage(
                        "Please choose Class, Subject and Chapter."
                    );

                    return;
                }

                showLifewiseNotes(
                    classNo,
                    subject,
                    chapter,
                    language
                );

            });


            // LANGUAGE CHANGE
            languageSelect.addEventListener("change", function () {

                const classNo = classSelect.value;
                const subject = subjectSelect.value;
                const chapter = chapterSelect.value;
                const language = languageSelect.value;

                if (classNo && subject && chapter) {

                    showLifewiseNotes(
                        classNo,
                        subject,
                        chapter,
                        language
                    );

                }

            });

        }
    }


    // 5. STUDENT SIGN IN
    // Supports both signinForm and signInForm IDs
    const signInForm =
        document.getElementById("signinForm") ||
        document.getElementById("signInForm");

    if (signInForm) {

        signInForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const nameInput = document.getElementById("userName");
            const emailInput = document.getElementById("userEmail");

            if (!nameInput || !emailInput) return;

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();

            if (!name || !email) {

                alert("Please fill in all required details.");

                return;
            }

            // Demo only: do not store passwords or sensitive information.
            localStorage.setItem("lifewiseUserName", name);

            alert("Welcome to SMART LEARN X, " + name + "!");

            window.location.href = "index.html";

        });
    }


    // 6. DISPLAY STUDENT NAME
    const welcomeUser = document.getElementById("welcomeUser");

    if (welcomeUser) {

        const savedName = localStorage.getItem("lifewiseUserName");

        if (savedName) {

            welcomeUser.textContent =
                "Welcome, " + savedName + "!";

        }

    }


    // 7. STUDENT SIGN OUT
    const signOutButton = document.getElementById("signOutButton");

    if (signOutButton) {

        signOutButton.addEventListener("click", function () {

            localStorage.removeItem("lifewiseUserName");

            alert("You have signed out successfully.");

            window.location.href = "index.html";

        });

    }


    // 8. BACK TO TOP
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // 9. CONSOLE BRANDING
    console.log(
        "%c SMART LEARN X ",
        "background:#102c3b;color:#45d9e8;font-size:18px;font-weight:bold;padding:10px;"
    );

    console.log("Created by Abhinav");

});
