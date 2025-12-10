let calender = document.getElementById("calender");
for(let day = 1; day <= 30; day++) {
    let dayBox = document.createElement("div");
    dayBox.classList.add("day");
    dayBox.innerText = day;

    dayBox.addEventListener("click", function(){
        let mood =prompt("Enter today's mood");

        if(mood) {
            alert("Today's mood is: " + mood);
        } else {
            alert("No mood entered");
        }
    });

    calender.appendChild(dayBox)
}