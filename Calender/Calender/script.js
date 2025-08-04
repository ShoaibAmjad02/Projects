let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();
const calendarBody = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");
function generateCalendar(month, year) {
    const firstDay = new Date(year, month, 1).getDay(); 
    const daysInMonth = new Date(year, month + 1, 0).getDate(); 
    
    calendarBody.innerHTML = "";

    // Set month and year in the header
    monthYear.textContent = `${getMonthName(month)} ${year}`;

    let row = document.createElement("tr");

    for (let i = 0; i < firstDay; i++) {
        let cell = document.createElement("td");
        row.appendChild(cell);
    }
    let day = 1;
    for (let i = firstDay; i < 7; i++) {
        let cell = document.createElement("td");
        cell.textContent = day++;
        
        if (currentMonth === month && currentYear === year && currentDate.getDate() === day - 1) {
            cell.classList.add("today");
        }

        row.appendChild(cell);
    }
    calendarBody.appendChild(row);

    while (day <= daysInMonth) {
        row = document.createElement("tr");
        for (let i = 0; i < 7 && day <= daysInMonth; i++) {
            let cell = document.createElement("td");
            cell.textContent = day++;
            if (currentMonth === month && currentYear === year && currentDate.getDate() === day - 1) {
                cell.classList.add("today");
            }
            
            row.appendChild(cell);
        }
        calendarBody.appendChild(row);
    }
}

function changeMonth(direction) {
    currentMonth += direction;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    generateCalendar(currentMonth, currentYear);
    monthSelect.selectedIndex = currentMonth;
}

function getMonthName(month) {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return months[month];
}
monthSelect.addEventListener("change", function() {
    const selectedMonth = monthSelect.selectedIndex; 
    currentMonth = selectedMonth;  
    generateCalendar(currentMonth, currentYear);  
});

generateCalendar(currentMonth, currentYear);
