/* =========================
   APP INITIALIZATION
========================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeApp();

});


/* =========================
   INITIALIZE APPLICATION
========================= */
loadTheme();
function initializeApp(){

    const currentRoute =
    window.location.hash.replace("#", "");

if(currentRoute){

    navigateTo(currentRoute);

}
else{

    navigateTo("landing");

}

}