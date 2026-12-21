$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        }, 500, 'linear')
    });

    // Fast AJAX contact form submission with timeout and mailto fallback
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit-btn');
    const formStatus = document.getElementById('form-status');

    if (contactForm && submitBtn && formStatus) {
        const emailInput = contactForm.querySelector('input[name="email"]');
        if (emailInput) {
            emailInput.addEventListener('input', function () {
                const start = this.selectionStart;
                const end = this.selectionEnd;
                this.value = this.value.toLowerCase();
                if (start !== null && end !== null) {
                    this.setSelectionRange(start, end);
                }
            });
        }

        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const name = (contactForm.querySelector('input[name="name"]')?.value || '').trim();
            const email = (contactForm.querySelector('input[name="email"]')?.value || '').trim().toLowerCase();
            const phone = (contactForm.querySelector('input[name="phone"]')?.value || '').trim();
            const message = (contactForm.querySelector('textarea[name="message"]')?.value || '').trim();

            if (!name || !email || !message) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill in your name, email, and message.';
                return;
            }

            const btnText = submitBtn.querySelector('.btn-text');
            submitBtn.disabled = true;
            if (btnText) btnText.textContent = 'Sending...';
            formStatus.className = 'form-status loading';
            formStatus.textContent = 'Sending your message...';

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);

            try {
                const response = await fetch('https://formsubmit.co/ajax/m.mudaser101@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        phone: phone || 'Not provided',
                        message: message,
                        _subject: 'New Message from Mudaser Portfolio',
                        _template: 'table',
                        _captcha: 'false'
                    }),
                    signal: controller.signal
                });

                clearTimeout(timeoutId);

                if (response.ok) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                    contactForm.reset();
                } else {
                    throw new Error(`Server responded with status ${response.status}`);
                }
            } catch (err) {
                clearTimeout(timeoutId);
                const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
                const body = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage:\n${message}`
                );
                const mailtoUrl = `mailto:m.mudaser101@gmail.com?subject=${subject}&body=${body}`;

                formStatus.className = 'form-status error';
                formStatus.innerHTML =
                    'The form server is currently busy. ' +
                    `<a href="${mailtoUrl}" class="mailto-fallback">Click here to send via your email app</a>.`;
            } finally {
                submitBtn.disabled = false;
                if (btnText) btnText.textContent = 'Submit';
            }
        });
    }

});

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | Mudaser";
            $("#favicon").attr("href", "assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "assets/images/favhand.png");
        }
    });


// Typed.js professional title animation
var typed = new Typed(".typing-text", {
    strings: [
        "Software Developer",
        "ERP Application Developer",
        "Full Stack Web Developer"
    ],
    loop: true,
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1400,
    startDelay: 300,
    smartBackspace: true,
    showCursor: true,
    cursorChar: "|"
});

async function fetchData(type = "skills") {
    let response
    type === "skills" ?
        response = await fetch("skills.json")
        :
        response = await fetch("./projects/projects.json")
    const data = await response.json();
    return data;
}

function showSkills(skills) {
    const skillsContainer = document.getElementById("skillsContainer");
    if (!skillsContainer) {
        return;
    }

    skillsContainer.replaceChildren();

    skills.forEach((category, categoryIndex) => {
        const categoryElement = document.createElement("div");
        const heading = document.createElement("h3");
        const categoryIcon = document.createElement("span");
        const categoryIconInner = document.createElement("i");
        const categoryTitleText = document.createElement("span");
        const skillGrid = document.createElement("div");
        const headingId = `skill-category-${categoryIndex + 1}`;

        categoryElement.className = "skill-category";
        categoryElement.style.setProperty("--category-accent-rgb", category.accent);

        heading.className = "skill-category-title";
        heading.id = headingId;

        categoryIcon.className = "skill-category-icon";
        categoryIcon.setAttribute("aria-hidden", "true");
        categoryIconInner.className = category.icon || "fas fa-code";
        categoryIcon.appendChild(categoryIconInner);

        categoryTitleText.textContent = category.name;
        heading.append(categoryIcon, categoryTitleText);

        skillGrid.className = "skill-grid";
        skillGrid.setAttribute("role", "list");
        skillGrid.setAttribute("aria-labelledby", headingId);

        category.skills.forEach(skill => {
            const card = document.createElement("div");
            const iconWrap = document.createElement("div");
            const icon = document.createElement("i");
            const name = document.createElement("span");

            card.className = "skill-card";
            if (skill.name.length > 22) {
                card.classList.add("skill-card--wide");
            }
            card.setAttribute("role", "listitem");
            card.style.setProperty("--skill-accent-rgb", skill.accent);

            iconWrap.className = "skill-card-icon-wrap";
            iconWrap.setAttribute("aria-hidden", "true");
            icon.className = `skill-card-icon ${skill.icon}`;
            iconWrap.appendChild(icon);

            name.className = "skill-card-name";
            name.textContent = skill.name;

            card.append(iconWrap, name);
            skillGrid.appendChild(card);
        });

        categoryElement.append(heading, skillGrid);
        skillsContainer.appendChild(categoryElement);
    });

    srtop.reveal('.skills .skill-category', { interval: 200 });
    srtop.reveal('.skills .skill-card', { interval: 50 });
}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    let projectHTML = "";
    projects.slice(0, 10).filter(project => project.category != "android").forEach(project => {
        projectHTML += `
        <div class="box tilt">
      <img draggable="false" src="./assets/images/projects/${project.image}.png" alt="${project.name}" onerror="this.style.display='none'" />
      <div class="content">
        <div class="tag">
        <h3>${project.name}</h3>
        </div>
        <div class="desc">
          <p>${project.desc}</p>
          <div class="btns">
            
            <a href="${project.links.code}" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>
          </div>
        </div>
      </div>
    </div>`
    });
    projectsContainer.innerHTML = projectHTML;

    // <!-- tilt js effect starts -->
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });
    // <!-- tilt js effect ends -->

    /* ===== SCROLL REVEAL ANIMATION ===== */
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });

    /* SCROLL PROJECTS */
    srtop.reveal('.work .box', { interval: 200 });

}

fetchData().then(showSkills).catch(error => {
    console.error("Unable to load skills:", error);
    const skillsContainer = document.getElementById("skillsContainer");
    if (skillsContainer) {
        skillsContainer.textContent = "Skills are temporarily unavailable.";
    }
});

fetchData("projects").then(data => {
    showProjects(data);
});

// <!-- tilt js effect starts -->
VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});
// <!-- tilt js effect ends -->


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// disable developer mode
document.onkeydown = function (e) {
    if (e.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}

// Start of Tawk.to Live Chat
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
    var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = 'https://embed.tawk.to/69623ef210a230197fa5def8/1jejsbp0i';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    s0.parentNode.insertBefore(s1, s0);
})();
// End of Tawk.to Live Chat


/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });


/* SCROLL SKILLS */
srtop.reveal('.skills .container', { interval: 200 });

/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });
