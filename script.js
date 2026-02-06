document.addEventListener("DOMContentLoaded", () => {

    /* DARK MODE TOGGLE */
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light");
        });
    }

    /* COUNTER ANIMATION (DOAR DACĂ EXISTĂ) */
    const counters = document.querySelectorAll(".stat h2");

    counters.forEach(counter => {
        const target = +counter.getAttribute("data-count");
        let count = 0;

        const update = () => {
            count += Math.ceil(target / 80);
            if (count < target) {
                counter.innerText = count;
                requestAnimationFrame(update);
            } else {
                counter.innerText = target;
            }
        };

        update();
    });

    /* SCROLL REVEAL */
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.2 });

    reveals.forEach(r => observer.observe(r));

});
