
const responsive = {
    0: {
        items: 1
    },
    320: {
        items: 1
    },
    560: {
        items: 2
    },
    960: {
        items: 3
    }
}

$(document).ready(function () {


    // loadContent("navbar.html", "navbar-container");

    console.log('Document is ready');
    function initializeNavbar() {
        const $nav = $('.nav');
        const $toggleCollapse = $('.toggle-collapse');

        console.log('Nav:', $nav);
        console.log('Toggle Collapse:', $toggleCollapse);

        // Function to handle collapse based on screen size
    function handleNavCollapse() {
        if ($(window).width() <= 750) {
            $nav.addClass('collapse'); // Collapse on mobile
        } else {
            $nav.removeClass('collapse'); // Expand on larger screens
        }
    }

    // Initial check
    handleNavCollapse();

    // Check on window resize
    $(window).resize(handleNavCollapse);

        if ($nav.length && $toggleCollapse.length) {
            $toggleCollapse.on('click', function () {
                $nav.toggleClass('collapse');
                console.log('Toggle button clicked');
            });
        } else {
            console.log('Elements not found');
        }
    }

    // Load navbar content and initialize navbar
    function loadNavbar() {
        $.get('navbar.html', function (data) {
            $('#navbar-container').html(data);
            initializeNavbar(); // Initialize navbar after loading content
        }).fail(function () {
            console.error('Error loading navbar content');
        });
    }

    // Call loadNavbar function to load and initialize the navbar
    loadNavbar()

    $('.owl-carousel').owlCarousel({
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        nav: true,
        dots: false,
        navText: [
            $('.owl-nav-prev').get(0),
            $('.owl-nav-next').get(0)
        ],
        responsive: responsive
    });

    //click to scroll to top
    $('.move-up span').click(function () {
        $('html,body').animate({
            scrollTop: 0
        }, 1000);
    })


    //AOS Instance
    AOS.init();

    $('#explore-button').on('click', function () {
        $('html, body').animate({
            scrollTop: $('#carousel-section').offset().top
        }, 1000); // 1000 milliseconds = 1 second for smooth scrolling
    });

    loadContent("education.html", "education-content");
    loadContent("work.html", "work-content");
    loadContent("footer.html", "footer-container");

    function loadContent(url, elementId) {
        $.get(url, function (data) {
            $("#" + elementId).html(data);
        }).fail(function () {
            console.error('Error loading content from ' + url);
        });
    }

});

