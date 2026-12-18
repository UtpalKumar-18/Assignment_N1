/* ==========================================================================
   N. NANDITHA — PORTFOLIO
   Shared custom script used by all 4 pages (index, resume, biodata, contact).
   Uses jQuery (loaded from CDN before this file) + vanilla JavaScript.
   Every feature is commented so it is easy to explain in a viva/practical.
   ========================================================================== */

$(document).ready(function () {
    "use strict";

    /* ------------------------------------------------------------------
       1. FOOTER — CURRENT YEAR
       Fills the #year span in the footer with the current year.
    ------------------------------------------------------------------ */
    $("#year").text(new Date().getFullYear());

    /* ------------------------------------------------------------------
       2. ACTIVE NAVIGATION HIGHLIGHTING
       Detects the current page from the URL and marks the matching
       nav link as .active (the CSS draws the animated underline).
    ------------------------------------------------------------------ */
    var currentPage = window.location.pathname.split("/").pop(); // e.g. "resume.html"
    if (currentPage === "" || currentPage === "/") { currentPage = "index.html"; }
    var pageKey = currentPage.replace(".html", "");               // e.g. "resume"

    $(".nav-link").each(function () {
        $(this).toggleClass("active", $(this).data("page") === pageKey);
    });

    /* ------------------------------------------------------------------
       3. RESPONSIVE MOBILE NAVIGATION (hamburger menu)
       Toggles the .open class on the menu and swaps the bars/x-mark icon.
    ------------------------------------------------------------------ */
    var $navToggle = $("#navToggle");
    var $navMenu   = $("#navMenu");

    $navToggle.on("click", function () {
        var isOpen = $navMenu.toggleClass("open").hasClass("open");
        $(this).attr("aria-expanded", isOpen);
        // swap icon: fa-bars <-> fa-xmark
        $(this).find("i").toggleClass("fa-bars", !isOpen).toggleClass("fa-xmark", isOpen);
    });

    // Close the mobile menu whenever a navigation link is clicked
    $(".nav-link").on("click", function () {
        $navMenu.removeClass("open");
        $navToggle.attr("aria-expanded", "false");
        $navToggle.find("i").addClass("fa-bars").removeClass("fa-xmark");
    });

    // Close the mobile menu with the Escape key (accessibility)
    $(document).on("keydown", function (e) {
        if (e.key === "Escape" && $navMenu.hasClass("open")) {
            $navMenu.removeClass("open");
            $navToggle.attr("aria-expanded", "false");
            $navToggle.find("i").addClass("fa-bars").removeClass("fa-xmark");
        }
    });

    /* ------------------------------------------------------------------
       4. NAVBAR SHADOW ON SCROLL + BACK-TO-TOP BUTTON
    ------------------------------------------------------------------ */
    var $navbar = $("#navbar");
    var $backToTop = $("#backToTop");

    $(window).on("scroll", function () {
        var scrollY = $(window).scrollTop();
        $navbar.toggleClass("scrolled", scrollY > 10);   // add shadow after scrolling
        $backToTop.toggleClass("visible", scrollY > 400); // show button after 400px
    });

    // Smooth scroll back to the top when the button is clicked
    $backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 600);
    });

    /* ------------------------------------------------------------------
       5. SMOOTH SCROLLING for in-page anchors (e.g. the hero scroll-down
          arrow pointing to #about). Offset accounts for the fixed navbar.
    ------------------------------------------------------------------ */
    $('a[href^="#"]').on("click", function (e) {
        var targetId = $(this).attr("href");
        if (targetId.length > 1 && $(targetId).length) {
            e.preventDefault();
            var targetTop = $(targetId).offset().top - 70; // 70px navbar offset
            $("html, body").animate({ scrollTop: targetTop }, 700);
        }
    });

    /* ------------------------------------------------------------------
       6. SCROLL REVEAL ANIMATIONS
       Elements with .reveal fade/slide in when they enter the viewport.
       Uses IntersectionObserver (vanilla JS) with a jQuery fallback.
    ------------------------------------------------------------------ */
    var revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    $(entry.target).addClass("revealed");
                    revealObserver.unobserve(entry.target); // animate only once
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        revealElements.forEach(function (el) { revealObserver.observe(el); });
    } else {
        // Fallback for very old browsers: just show everything
        $(".reveal").addClass("revealed");
    }

    /* ------------------------------------------------------------------
       7. COUNT-UP ANIMATION for the academic highlight numbers (CGPA 9.31)
       Animates from 0 to the value stored in data-count when visible.
    ------------------------------------------------------------------ */
    function countUp(el) {
        var $el = $(el);
        var target = parseFloat($el.data("count"));
        var decimals = (target % 1 !== 0) ? 2 : 0; // 9.31 -> 2 decimals
        var duration = 1600; // ms
        var startTime = null;

        function step(timestamp) {
            if (!startTime) { startTime = timestamp; }
            var progress = Math.min((timestamp - startTime) / duration, 1);
            $el.text((target * progress).toFixed(decimals));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                $el.text(target.toFixed(decimals)); // final exact value
            }
        }
        window.requestAnimationFrame(step);
    }

    var statNumbers = document.querySelectorAll(".stat-number[data-count]");
    if ("IntersectionObserver" in window && statNumbers.length) {
        var statObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    countUp(entry.target);
                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statNumbers.forEach(function (el) { statObserver.observe(el); });
    } else {
        $(".stat-number[data-count]").each(function () {
            var t = parseFloat($(this).data("count"));
            $(this).text((t % 1 !== 0) ? t.toFixed(2) : t);
        });
    }

    /* ------------------------------------------------------------------
       8. RESUME PRINT / DOWNLOAD
       The "PRINT / DOWNLOAD RESUME" button calls window.print().
       The A4 print stylesheet lives in css/style.css (@media print).
    ------------------------------------------------------------------ */
    $("#printBtn").on("click", function () {
        window.print();
    });

    /* ------------------------------------------------------------------
       9. SUBTLE INTERACTIVE HOVER — gentle parallax on the hero orbs
       (desktop only; skipped on touch devices to save battery)
    ------------------------------------------------------------------ */
    var $hero = $(".hero");
    if ($hero.length && window.matchMedia("(pointer: fine)").matches) {
        $hero.on("mousemove", function (e) {
            var rect = this.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 .. 0.5
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            $(".orb-1").css("transform", "translate(" + x * 30 + "px," + y * 30 + "px)");
            $(".orb-2").css("transform", "translate(" + x * -24 + "px," + y * -24 + "px)");
            $(".orb-3").css("transform", "translate(" + x * 16 + "px," + y * 16 + "px)");
        });
        $hero.on("mouseleave", function () {
            $(".orb").css("transform", "translate(0,0)");
        });
    }

    /* ------------------------------------------------------------------
       10. INTERACTIVE CARD HOVER feedback (vanilla)
       Adds a soft "lift" class while the pointer is over any .card —
       the visual transition itself is handled in CSS.
    ------------------------------------------------------------------ */
    document.querySelectorAll(".card").forEach(function (card) {
        card.addEventListener("mouseenter", function () { card.classList.add("is-hovered"); });
        card.addEventListener("mouseleave", function () { card.classList.remove("is-hovered"); });
    });
});
