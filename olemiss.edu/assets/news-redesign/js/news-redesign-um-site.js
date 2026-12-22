document.addEventListener("DOMContentLoaded", function () {
    // Events Swiper
    const rdNewsEventsSwiper = new Swiper(".swiper.rd-news-events-swiper", {
        direction: "horizontal",
        slidesPerView: 1,
        watchSlidesProgress: true,

        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },

        breakpoints: {
            500: {
                slidesPerView: 2,
            },
            650: {
                slidesPerView: 3,
            },
            875: {
                slidesPerView: 4,
            },
        },
    });

    // Handle video playback
    const mainVideoWrapper = document.querySelectorAll(
        ".videos__main-video-wrapper"
    );
    mainVideoWrapper.forEach(function (wrapper) {
        const wrapperImage = wrapper.querySelector(".videos__main-video-image");
        const loadingSpinner = wrapper.querySelector(".loading-spinner"); // Select the spinner
        // check if the wrapper has a youtube-src attribute
        let videoSrc = "";
        if (wrapperImage.hasAttribute("data-youtube-src")) {
            videoSrc = wrapperImage.getAttribute("data-youtube-src");
        } else if (wrapperImage.hasAttribute("data-vimeo-src")) {
            videoSrc = wrapperImage.getAttribute("data-vimeo-src");
        }
        wrapper.addEventListener("click", function () {
            // Show the loading spinner when the video starts to load
            loadingSpinner.style.display = "block";

            const iframe = document.createElement("iframe");
            iframe.setAttribute("width", "560");
            iframe.setAttribute("height", "315");
            iframe.setAttribute("src", videoSrc);
            iframe.setAttribute("frameborder", "0");
            iframe.setAttribute(
                "allow",
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            );
            iframe.setAttribute("allowfullscreen", "1");
            wrapperImage.style.opacity = 0;

            // When the iframe is loaded, hide the spinner
            iframe.onload = function () {
                loadingSpinner.style.display = "none";
            };

            setTimeout(() => {
                wrapperImage.replaceWith(iframe);
            }, 250);
        });
    });
});
