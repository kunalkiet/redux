import './EventToDo.css'
export function EventToDo() {
    function handleSubmit(e) {
        e.preventDefault();
        const input = e.target.task;
        const taskValue = input.value.trim();
        if (taskValue === "") {
            alert("Can not add empty task");
            return;
        }
        alert("Your task is added");
        const li = document.createElement("li");
        li.innerHTML = `<span>${taskValue}</span>
        <button class="deleteBtn">Delete</button>`;
        document.getElementById("taskList").appendChild(li);
    }
    function handleListClick(e) {
        if (e.target.className === "deleteBtn") {
            e.target.parentElement.remove();
        }
    }
    return (
        <div id="div1">
            <h1 id="htn">TO DO LIST</h1>
            <form onSubmit={handleSubmit}>
                <input id="in1" type="text" name="task" placeholder="Enter task" />
                <button id="btn" type="submit" >ADD TASK</button>
            </form>
            <ul id="taskList" onClick={handleListClick}></ul>
        </div>
    )
}