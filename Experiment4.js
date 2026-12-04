

const button = document.getElementById("theme-toggle");

const root = document.documentElement;


button.addEventListener("click", function () {

  
    const currentTheme = root.getAttribute("data-theme");

   
    if (currentTheme === "light") {
        root.setAttribute("data-theme", "dark");
    } else {
        root.setAttribute("data-theme", "light");
    }

});
