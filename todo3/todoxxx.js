const taskInput=document.getElementById("task-input");
const addBtn=document.getElementById("add-btn");
const taskList=document.getElementById("task-list");
const doneCount=document.getElementById("done-count");
const totalCount=document.getElementById("total-count");

let tasks=[];
const saved=localStorage.getItem("tasks2");

if(saved!==null){
    tasks=JSON.parse(saved);
}

function saveTasks(){
    localStorage.setItem("tasks2",JSON.stringify(tasks));
}

function showTasks(){
    taskList.innerHTML="";

    let done=0;


    tasks.forEach(function(task,index){
        const li=document.createElement("li");
        li.textContent=task.text;

        if(task.done){
            li.classList.add("done");
            done=done+1;
        }

        li.addEventListener("click",function(){
            tasks[index].done=!tasks[index].done;
            saveTasks();
            showTasks();
        });

        const deleteBtn=document.createElement("button");
        deleteBtn.textContent="Delete";

        deleteBtn.addEventListener("click",function(event){
            event.stopPropagation();
            tasks.splice(index,1);
            saveTasks();
            showTasks();
        });
        
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    doneCount.textContent=done;
    totalCount.textContent=tasks.length;
}


addBtn.addEventListener("click",function(){
    const text=taskInput.value.trim();

    if(text===""){
        return;

    }

    tasks.push({text:text,done:false});

    saveTasks();
    showTasks();
    taskInput.value="";
});

showTasks();
