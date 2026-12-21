const tasks = [
    {
        id: 1,
        title: "Study Javascript",
        description: "Practice object and arrays",
        category: "Study",
        priority: "High",
        dueDate: "2023-12-20",
        status: "In Progress",
    },
    
    {
        id: 2,
        title: "Workout",
        description: "Go to the gym for 1 hour",
        category: "Health",
        priority: "Medium",
        dueDate: "2023-12-21",
        status: "Not Started",  
    },
    
    {    
        id: 3,
        title: "Grocery Shopping",
        description: "Buy fruits and vegetables",
        category: "Personal",
        priority: "Low",
        dueDate: "2023-12-22",
        status: "Not Started"
},

];

// function for the displaying the tasks
function displayTasks(){
    tasks.forEach(function(task){
        console.log(
            `${task.title} | ${task.category} | ${task.priority} | ${task.status} | ${task.dueDate}`
        );
    })
}

// function for adding a new task
function addTask(task){
    tasks.push(task);
}

function editTask(id, updates){
    const task = tasks.find(function(task){
        return task.id === id;
    });

    if(!task){
        console.log(`Task with id ${id} not found.`);
        return;
    }
    Object.assign(task, updates);
}

function deleteTask(id){
    const taskIndex = tasks.findIndex(function(task){
        return task.id === id;
    });

    if(taskIndex === -1){
        console.log(`Task with id ${id} not found.`);
    } else {
        tasks.splice(taskIndex, 1);
    }
}

function completeTask(id){
    const task = tasks.find(function(task){
        return task.id === id;
    });

    if(!task){
        console.log(`Task with id ${id} not found.`);
        return;
    }
    task.status = "Completed";
}

function showsStatistics(){
    const total = tasks.length;
    const completed = tasks.filter(function(task){
        return task.status === "Completed";
    }).length;
    const pending = tasks.filter(function(task){
        return task.status === "Pending";
    }).length;

    console.log(`Total tasks: ${total}`);
    console.log(`Completed tasks: ${completed}`);
    console.log(`Pending tasks: ${pending}`);
}
addTask({
    id: 4,
    title: "Review notes",
    description: "Read today's study notes",
    category: "Study",
    priority: "Medium",
    dueDate: "2026-12-21",
    status: "Pending",
});


function searchTasks(searchText){
    const searchTerm = searchText.toLowerCase();

    return tasks.filter(function(task){
        return task.title.toLowerCase().includes(searchTerm);
    });
}

function filterTasks(criteria){
    return tasks.filter(function(task){
        const matchesCategory = !criteria.category || task.category === criteria.category;
        const matchesPriority = !criteria.priority || task.priority === criteria.priority;
        const matchesStatus = !criteria.status || task.status === criteria.status;

        return matchesCategory && matchesPriority && matchesStatus;
    });
}

function sortTasks(sortBy){
    const priorityOrder = {
        "High": 1,
        "Medium": 2,
        "Low": 3
    };

    return [...tasks].sort(function(taskA, taskB){
        if(sortBy === "priority"){
            return priorityOrder[taskA.priority] - priorityOrder[taskB.priority];
        }
        if(sortBy === "dueDate"){
            return new Date(taskA.dueDate) - new Date(taskB.dueDate);
        }
        return 0;
    });
}

displayTasks();
showsStatistics();
console.log(searchTasks("study"));
console.log(filterTasks({ priority: "High" }));
console.log(sortTasks("dueDate"));