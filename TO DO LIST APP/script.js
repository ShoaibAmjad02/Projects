const inputBox = document.getElementById("input-box");
const ListContainer= document.getElementById("List-container");

function addTask() {
    if(inputBox.value === ''){
        alert("You must write something!");
    }else{
        let li = document.createElement("LI");
        li.innerHTML = inputBox.value;
        ListContainer.appendChild(li);
        let span = document.createElement("SPAN");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

ListContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    } 
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
});

function saveData(){
    localStorage.setItem("data", ListContainer.innerHTML);
}

function showTask(){
    ListContainer.innerHTML = localStorage.getItem("data");
}
showTask();