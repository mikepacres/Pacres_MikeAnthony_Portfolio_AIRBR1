const DATA_URL = "data/portfolio.json";

let allProjects = [];

let activeFilter = "All";

function showOnly(state) {
    document.getElementById("loadingState").hidden = state !== "loading";
    document.getElementById("errorState").hidden = state !== "error";
    document.getElementById("main").hidden = state !== "main";
}

async function loadPortfolio() {
    showOnly("loading");

    try {
        const response = await fetch(DATA_URL, { cache: "no-cache" });

        if (!response.ok) {
            throw new Error("Could not load the file. Status: " + response.status);
        }

        const data = await response.json();

        showPortfolio(data);
        showOnly("main");
        updateActiveLink();
    } catch (error) {
        console.warn("Load error:", error);
        document.getElementById("errorMessage").textContent =
            "Unable to load portfolio data. Please check your connection and try again.";
        showOnly("error");
    }
}

function showPortfolio(data) {
    showHero(data.personalInfo);
    showAbout(data.personalInfo);
    showSkills(data.skills);

    allProjects = data.projects;
    showFilterButtons();
    showProjects();

    showEducation(data.education);
    showContact(data.socialLinks);
    showFooter(data.personalInfo, data.footer);
}

function showHero(info) {
    document.title = info.fullName + " | Portfolio";

    document.getElementById("brand").innerHTML = info.firstName + "<span>.</span>";

    document.getElementById("heroGreeting").textContent = "Hello, I'm";
    document.getElementById("heroName").textContent = info.fullName;
    document.getElementById("heroTitle").textContent = info.title;
    document.getElementById("heroTagline").textContent = info.tagline;

    const picture = document.getElementById("profileImage");
    picture.src = info.profileImage;
    picture.alt = info.profileAlt;

    let buttons = "";
    if (info.cta && info.cta.label) {
        buttons += '<a class="btn btn-primary" href="' + info.cta.link + '">' + info.cta.label + "</a>";
    }
    buttons += '<a class="btn" href="#contact">Contact Me</a>';
    document.getElementById("heroActions").innerHTML = buttons;
}

function showAbout(info) {
    let paragraphs = "";
    for (let i = 0; i < info.about.length; i++) {
        paragraphs += "<p>" + info.about[i] + "</p>";
    }
    document.getElementById("aboutText").innerHTML = paragraphs;

    let tags = "";
    for (let i = 0; i < info.interests.length; i++) {
        tags += '<li class="tag">' + info.interests[i] + "</li>";
    }
    document.getElementById("interestList").innerHTML = tags;
}

function showSkills(skills) {
    let html = "";

    for (let i = 0; i < skills.length; i++) {
        html += '<article class="skill-card">';
        html += "<h3>" + skills[i].category + "</h3>";
        html += "<ul>";

        for (let j = 0; j < skills[i].items.length; j++) {
            html += "<li>" + skills[i].items[j] + "</li>";
        }

        html += "</ul>";
        html += "</article>";
    }

    document.getElementById("skillsContainer").innerHTML = html;
}

function showFilterButtons() {
    const technologies = ["All"];

    for (let i = 0; i < allProjects.length; i++) {
        for (let j = 0; j < allProjects[i].technologies.length; j++) {
            const tech = allProjects[i].technologies[j];

            if (!technologies.includes(tech)) {
                technologies.push(tech);
            }
        }
    }

    const box = document.getElementById("projectFilters");
    box.innerHTML = "";

    for (let i = 0; i < technologies.length; i++) {
        const tech = technologies[i];

        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-btn";
        button.textContent = tech;
        button.setAttribute("aria-pressed", tech === activeFilter ? "true" : "false");

        button.addEventListener("click", function () {
            activeFilter = tech;

            const allButtons = box.querySelectorAll(".filter-btn");
            for (let k = 0; k < allButtons.length; k++) {
                allButtons[k].setAttribute("aria-pressed", allButtons[k] === button ? "true" : "false");
            }

            showProjects();
        });

        box.appendChild(button);
    }
}

function showProjects() {
    const searchText = document.getElementById("projectSearch").value.trim().toLowerCase();

    let html = "";
    let count = 0;

    for (let i = 0; i < allProjects.length; i++) {
        const project = allProjects[i];

        const matchesFilter = activeFilter === "All" || project.technologies.includes(activeFilter);

        const allText = (project.title + " " + project.description + " " + project.technologies.join(" ")).toLowerCase();
        const matchesSearch = allText.includes(searchText);

        if (!matchesFilter || !matchesSearch) {
            continue;
        }

        count++;

        html += '<article class="project-card">';

        if (project.image) {
            html += '<img src="' + project.image + '" alt="' + project.imageAlt + '" loading="lazy" onerror="this.style.display=\'none\'">';
        }

        html += '<div class="project-body">';
        html += "<h3>" + project.title + "</h3>";
        html += "<p>" + project.description + "</p>";

        html += '<ul class="tag-list">';
        for (let j = 0; j < project.technologies.length; j++) {
            html += '<li class="tag">' + project.technologies[j] + "</li>";
        }
        html += "</ul>";

        if (project.link && project.link !== "#") {
            html += '<a class="project-link" href="' + project.link + '" target="_blank" rel="noopener noreferrer">View project →</a>';
        }

        html += "</div>";
        html += "</article>";
    }

    if (count === 0) {
        html = '<p class="empty-msg">No projects match. Try a different word or choose All.</p>';
    }

    document.getElementById("projectsContainer").innerHTML = html;
    document.getElementById("projectCount").textContent =
        "Showing " + count + " of " + allProjects.length + " projects";
}

function showEducation(educationList) {
    let html = "";

    for (let i = 0; i < educationList.length; i++) {
        const school = educationList[i];

        html += '<li class="timeline-item">';
        html += '<div class="timeline-head">';
        html += "<h3>" + school.institution + "</h3>";
        html += '<span class="timeline-years">' + school.years + "</span>";
        html += "</div>";

        if (school.program) {
            html += '<p class="timeline-program">' + school.program + "</p>";
        }
        if (school.description) {
            html += "<p>" + school.description + "</p>";
        }

        html += "</li>";
    }

    document.getElementById("educationContainer").innerHTML = html;
}

function showContact(links) {
    let html = "";

    for (let i = 0; i < links.length; i++) {
        const link = links[i];
        const isEmail = link.url.startsWith("mailto:");

        html += '<li class="contact-item">';
        html += '<div class="contact-info">';
        html += "<strong>" + link.platform + "</strong>";

        if (isEmail) {
            html += '<a href="' + link.url + '">' + link.label + "</a>";
        } else {
            html += '<a href="' + link.url + '" target="_blank" rel="noopener noreferrer">' + link.label + "</a>";
        }

        html += "</div>";

        if (isEmail) {
            const email = link.url.replace("mailto:", "");
            html += '<button type="button" class="copy-btn" data-email="' + email + '" aria-label="Copy email address ' + email + '">Copy</button>';
        }

        html += "</li>";
    }

    document.getElementById("contactContainer").innerHTML = html;

    const copyButtons = document.querySelectorAll(".copy-btn");
    for (let i = 0; i < copyButtons.length; i++) {
        const button = copyButtons[i];
        button.addEventListener("click", function () {
            copyEmail(button.dataset.email);
        });
    }
}

function showFooter(info, footer) {
    document.getElementById("footerText").textContent = footer.studentName || info.fullName;
    document.getElementById("copyright").textContent = footer.copyright;
}

function setupMobileMenu() {
    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function setMenu(isOpen) {
        navLinks.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    menuButton.addEventListener("click", function () {
        setMenu(!navLinks.classList.contains("open"));
    });

    const links = navLinks.querySelectorAll("a");
    for (let i = 0; i < links.length; i++) {
        links[i].addEventListener("click", function () {
            setMenu(false);
        });
    }
}

function setupThemeToggle() {
    const themeButton = document.getElementById("themeToggle");
    const icon = themeButton.querySelector(".theme-icon");

    function setTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);

        if (theme === "dark") {
            icon.textContent = "☀";
            themeButton.setAttribute("aria-label", "Switch to light mode");
        } else {
            icon.textContent = "☾";
            themeButton.setAttribute("aria-label", "Switch to dark mode");
        }
    }

    let savedTheme = "dark";
    try {
        savedTheme = localStorage.getItem("theme") || "dark";
    } catch (error) {
    }
    setTheme(savedTheme);

    themeButton.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        const newTheme = current === "dark" ? "light" : "dark";

        setTheme(newTheme);

        try {
            localStorage.setItem("theme", newTheme);
        } catch (error) {
        }
    });
}

function setupSearch() {
    const searchBox = document.getElementById("projectSearch");

    searchBox.addEventListener("input", showProjects);
}

function setupBackToTop() {
    const backButton = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {
        backButton.hidden = window.scrollY < 400;
    });

    backButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function updateActiveLink() {
    const sections = document.querySelectorAll("main section");
    const links = document.querySelectorAll(".nav-link");

    const middle = window.scrollY + window.innerHeight / 2;

    let currentId = "";
    for (let i = 0; i < sections.length; i++) {
        const top = sections[i].offsetTop;
        const bottom = top + sections[i].offsetHeight;

        if (middle >= top && middle < bottom) {
            currentId = sections[i].id;
        }
    }

    for (let i = 0; i < links.length; i++) {
        const isCurrent = links[i].getAttribute("href") === "#" + currentId;
        links[i].classList.toggle("active", isCurrent);
    }
}

function setupActiveNavLink() {
    window.addEventListener("scroll", updateActiveLink);
}

let hideTimer = null;

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2200);
}

async function copyEmail(email) {
    try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied!");
    } catch (error) {
        showToast("Could not copy email.");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    setupMobileMenu();
    setupThemeToggle();
    setupSearch();
    setupBackToTop();
    setupActiveNavLink();

    document.getElementById("retryBtn").addEventListener("click", loadPortfolio);

    loadPortfolio();
});
