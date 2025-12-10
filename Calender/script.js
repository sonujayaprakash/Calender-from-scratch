let calender = document.getElementById("calender");
for(let day = 1; day <= 30; day++) {
    let dayBox = document.createElement("div");
    dayBox.classList.add("day");
    dayBox.innerText = day;

    dayBox.addEventListener("click", function(){
        alert("You clicked day" + day);
    });

    calender.appendChild(dayBox)
}