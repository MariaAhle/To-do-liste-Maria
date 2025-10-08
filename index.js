let toDoList = []
function add(){
    
    let value = document.getElementById("input").value;
    toDoList.push(value)
    let divList = document.getElementById("list");

    while (divList.hasChildNodes()){
        divList.removeChild(divList.firstChild);
    }
    
    for (let element of toDoList) {
        let pTag = document.createElement("p");
        pTag.textContent = element
        divList.appendChild(pTag);
    }


//function enter(){
    
    let input = document.getElementById("input");
    input.addEventListener("keypress", function(event) {
    
        if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("mBtn").click();
        }
    })
}

