const addBtn = document.querySelector("#addBtn");
const main = document.querySelector("#main")

const saveNotes = () =>{
    const notes = document.querySelectorAll(".note textarea");
    const data  = [];
    notes.forEach(
        (note) =>{
            data.push(note.value);
        }
    )
    localStorage.setItem("notes",JSON.stringify(data))
}

addBtn.addEventListener("click", function () {
  addNote();
});


const addNote = (text = " ") => {
  const note = document.createElement("div");
  note.classList.add("note");
  note.innerHTML = 
    `<div class="tool">
    <i class="save fas fa-save"></i>
    <i class="trash fas fa-trash"></i>
    </div>
    <textarea>${text}</textarea>`;

    note.querySelector(".trash").addEventListener(
        "click",
        function(){
            note.remove();
        }
    )

    note.querySelector(".save").addEventListener(
        "click" , 
        function(){
            saveNotes();
        }
    )

    note.querySelector("textarea").addEventListener(
        "focusout",
        function(){
            saveNotes();
        }
    )

    main.appendChild(note);
    saveNotes();
}

    (
        function(){
            const IsNotes = JSON.parse(localStorage.getItem("notes"));
            if(IsNotes === null){
                addNote()
            }else{
                IsNotes.forEach(
                    (IsNote) =>{
                        addNote(IsNote)
                    }
                )
            }
        }
    )()

