  // 1️⃣ alert → sirf message show karta hai
    alert("Welcome! JavaScript Dialogs Example");

    // 2️⃣ confirm → OK / Cancel poochta hai
    let confirmAns = confirm("Kya aap aage jana chahte ho?");
    alert("Answere of usre = " +confirmAns)
    // confirm ka result check karna
    if (confirmAns) {
        document.write("User ne OK dabaya<br>");

    } else {
        document.write("User ne Cancel dabaya<br>");
    }

    // 3️⃣ prompt → user se input leta hai
    let userName = prompt("Apna naam likho:");

    // agar user ne cancel nai kiya
    if (userName !== null) {
        document.write("User ka naam: " + userName + "<br>");
    } else {
        document.write("User ne prompt cancel kiya<br>");
    }

    //    Prompt mey agar hum cancel karte ha to ans null or
    //  kuch bi nhi likhtey to empty
        alert("Answere of usre = " +userName)
