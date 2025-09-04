import style from './AddTaskBtn.module.css';




export default function AddTaskBtn(prop){
    const addNewTaskHandler = newTask =>{
        if(newTask){
            
            prop.totalTasksNotCompletedRef.current = prop.totalTasksNotCompletedRef.current + 1;
            prop.setTasks(prevTasks => [...prevTasks, {completed: false, task: newTask}]);
            prop.searchTaskInput.current.value = "";
        };
    };

    return(
        <button onClick={() => addNewTaskHandler(prop.searchTaskInput.current.value)} className={style.addTaskBtn}>
            add task
        </button>
    );
};