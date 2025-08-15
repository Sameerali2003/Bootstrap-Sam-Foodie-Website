// active navbar
let nav = document.querySelector(".navigation-wrap");
window.onscroll = function(){
    if(document.documentElement.scrollTop > 20){
        nav.classList.add("scroll-on");
    }
    else{
        nav.classList.remove("scroll-on");
    }
}

// nav hide


let navBar = document.querySelectorAll(".nav-link");
let navcollapse = document.querySelector(".navbar-collapse.collapse");
navBar.forEach(function(a){
    a.addEventListener("click", function(){
        navcollapse.classList.remove("show");
    });
});

//counter design


document.addEventListener("DOMContentLoaded", () => {
    function counter(id, start, end, duration) {
        let obj = document.getElementById(id),
            current = start,
            range = end - start,
            increment = end > start ? 1 : -1,
            step = Math.abs(Math.floor(duration / range)),
            timer = setInterval(() => {
                current += increment;
                obj.textContent = current + "+";
                if (current == end) {
                    clearInterval(timer);
                }
            },
                step);


    }

    counter("count1", 0, 1000, 3000);
    counter("count2", 100, 1750, 8000);
    counter("count3", 600, 2500, 9000);
    counter("count4", 1000, 3000, 10000);

});








setInterval(() => {
  current = (current + 1) % testimonials.length;
  showTestimonial(current);
}, 3000); // Change every 3 seconds















// animation 


document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll(
        ".about-section, .food-type, .explore-food, .testimonial-section, .faq, .book-food, .footer, .top-banner"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // Run only once
            }
        });
    }, { threshold: 0.15 });

    elements.forEach(el => observer.observe(el));
});

