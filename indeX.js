document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll(".clientsContainer .container");
  
    function revealOnScroll() {
      elements.forEach((element) => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;
  
        if (elementPosition < screenHeight - 100) {
          element.classList.add("show");
        }
      });
    }
  
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Run once to check if any elements are already in view
  });

  
  document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        item.querySelector(".faq-question").addEventListener("click", () => {
            item.classList.toggle("active");
        });
    });
});
