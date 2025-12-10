
const input = document.getElementById("input");
const addHabitBtn = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");

input.addEventListener("keydown", (getKey) =>{ 
    if(getKey.key === "Enter") { addHabit();  }
  })
function addHabit()
{
    if(input.value === "") { alert("kindly provide Value")} 
    else
    {
        
        const li = document.createElement("li");
        li.style.listStyleType= "none";
        li.style.padding = "15px";
        li.style.fontSize = "25px";
        li.innerHTML = 
        `<p>
        <input type="checkbox" id="ifChecked" onClick="markDone(this)"/> 
        <span> ${input.value}</span> 
        <button onClick="Update(this)">Update </button> 
        <button onClick="Delete(this)">Delete </button>
        </p>`;
        habitList.appendChild(li);
        input.value = "";
    }
}

// btn is element reference
function Update(btn)
{
    const li = btn.parentElement;
    const span = li.querySelector("span");
    
    const newValue = prompt("Provide Value")
    if(newValue ==="")
    {
        alert("kindly Provide Value");
        Update(btn);
    }
    else{

        span.textContent = newValue;
    }
}

function Delete(btn)
{
    btn.parentElement.remove();
}

function markDone(ifChecked){
    // take next sibling of checked
    const nextElement = ifChecked.nextElementSibling;
    ///see if checked? if so add line through else none
    nextElement.style.textDecoration = ifChecked.checked? "line-through" :"none";
    setTimeout(() =>
    {
        ifChecked.parentElement.remove();
    }, 5000)
}