const addBtn = document.getElementById("addNote");
const clearBtn = document.getElementById("clearNote");
const input = document.getElementById("noteInput");
const container = document.getElementById("notesContainer");

let noteCount = 1;

// Add note
addBtn.addEventListener("click", function(){

    if(input.value.trim() === ""){
        alert("Please write a note");
        return;
    }

    const noteCard = document.createElement("div");
    noteCard.classList.add("noteCard");

    noteCard.innerHTML = `
        <h4>Note ${noteCount}</h4>
        <p>${input.value}</p>
        <button class="deleteBtn">Delete</button>
    `;

    container.appendChild(noteCard);

    // Delete note
    noteCard.querySelector(".deleteBtn").addEventListener("click", function(){
        noteCard.remove();
    });

    input.value = "";
    noteCount++;
});

// Clear textarea
clearBtn.addEventListener("click", function(){
    input.value = "";
});
