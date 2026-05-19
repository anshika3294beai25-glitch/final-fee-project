/* =========================
   PERFORMANCE DATA
========================= */

function getPerformanceData(){

    const data =
        localStorage.getItem("nextHirePerformance");

    return data
        ? JSON.parse(data)
        : {

            frontend: 65,
            interview: 50,
            skills: 8,
            tests: 0

        };

}


/* =========================
   SAVE PERFORMANCE
========================= */

function savePerformanceData(data){

    localStorage.setItem(
        "nextHirePerformance",
        JSON.stringify(data)
    );

}