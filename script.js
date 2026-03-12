// Simple Slideshow
let currentSlideIndex = 1;


document.addEventListener('DOMContentLoaded', () => {
    showSlide(currentSlideIndex);
    autoSlideShow();
});
function changeSlide(n) {
    showSlide(currentSlideIndex += n);
}

function showSlide(index) {}
function currentSlide(n) {
    showSlide(currentSlideIndex = n);
}


function showSlide(n) {
    const slides = document.getElementsByClassName('mySlides');
    const dots = document.getElementsByClassName('dot');
    

    if (n > slides.length) currentSlideIndex = 1;
    if (n < 1) currentSlideIndex = slides.length;
    

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('fade');
    }
    
  
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
   
    slides[currentSlideIndex - 1].classList.add('fade');
    dots[currentSlideIndex - 1].classList.add('active');
}


function autoSlideShow() {
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}


document.addEventListener('DOMContentLoaded', () => {
    document.removeEventListener("",)
    $('.show-more-btn').on('click', function() {
        $(this).prev('.more-details').slideToggle();
        $(this).text($(this).text() == 'Show More' ? 'Show Less' : 'Show More');
    });

   
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const admission = $('#admissionNumber').val()?.trim();
        const name = $('#fullName').val()?.trim();
        const email = $('#email').val()?.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

       
        $('.error-msg').hide();

        if (!admission) {
            $('#admissionError').show();
            isValid = false;
        }
        if (!name) {
            $('#nameError').show();
            isValid = false;
        }
        if (!email || !emailRegex.test(email)) {
            $('#emailError').show();
            isValid = false;
        }

        if (isValid) {
            $('#registrationForm').fadeOut(400, function() {
                $('#success-msg').fadeIn();
            });
        }
    });
});
