$(document).ready(function () {

    // Dark and Light Mode

    $(".theme-toggle").on("click", function () {

        $("body").toggleClass("dark");

        const darkMode = $("body").hasClass("dark");

        $(".theme-toggle").text(
            darkMode ? "☀ Light" : "☾ Dark"
        );

    });


    // Print or Save as PDF

    $(".print-btn").on("click", function () {

        window.print();

    });


    // Active Navigation

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    $("nav a").each(function () {

        if ($(this).attr("href") === currentPage) {

            $(this).addClass("active");

        }

    });

});