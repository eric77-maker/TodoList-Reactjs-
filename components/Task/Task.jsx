import MoveTaskUp from '../MoveTaskUpBtn/MoveTaskUpBtn';
import MoveTaskDown from '../MoveTaskDownBtn/MoveTaskDownBtn';
import RemoveTask from '../RemoveTaskBtn/RemoveTaskBtn';

import style from './Task.module.css';



//renders a task
export default function Task(prop){

    //moves a task one step up.
    const moveTaskUpHandler = index =>{
        if(index > 0){
            const updatedTasks = [...prop.tasks];
            [updatedTasks[index], updatedTasks[index-1]] = [updatedTasks[index-1], updatedTasks[index]];

            prop.setTasks(updatedTasks);
        };
    }; 

    //moves a task one step down. 
    const moveTaskDownHandler = index =>{
        if(index + 1 < prop.tasks.length){
            const updatedTasks = [...prop.tasks];
            [updatedTasks[index], updatedTasks[index+1]] = [updatedTasks[index+1], updatedTasks[index]];

            prop.setTasks(updatedTasks);
        }
    }; 

    //removes a task from an array of tasks
    const removeTaskHandler = index =>{
        let isFirstTask = false;
        let remainingTasks = 0;

        const updatedTasks = prop.tasks.filter((task, i) =>{
            if(i !== index){
                remainingTasks ++;
                return task;
            }else{
                if(i == 0){
                    isFirstTask = true;
                };
            }
        });

        const isCompleted = prop.tasks.filter((task, i)=> i == index);
    

        if(isFirstTask && remainingTasks < 1){
            prop.totalTasksNotCompletedRef.current = 0;
        }else{
            if(!isCompleted[0].completed){
                prop.totalTasksNotCompletedRef.current = prop.totalTasksNotCompletedRef.current - 1;
            };
        };

        prop.setTasks(updatedTasks);
    };
    

    //sets an existing task to completed
    const setTaskToCompletedHandler = index =>{
        const updatedTasks = [...prop.tasks];
        const task = prop.tasks.filter((task, i)=> i == index);
        updatedTasks[index] = {completed: true, task: task[0].task};

        prop.totalTasksNotCompletedRef.current = prop.totalTasksNotCompletedRef.current - 1;

        prop.setTasks(updatedTasks);
    };

    return(
        <div className={style.taskItem}>
            <span onClick={() =>setTaskToCompletedHandler(prop.taskIndex)} className={prop.task.completed? style.taskCompleted : style.taskNotCompleted}>
                {prop.task.task}
            </span>
            <div className={style.taskItemBtnDiv}>
                <MoveTaskUp  taskIndex={prop.taskIndex} moveTaskUpHandler={moveTaskUpHandler} />
                <MoveTaskDown taskIndex={prop.taskIndex} moveTaskDownHandler={moveTaskDownHandler} />
                <RemoveTask taskIndex={prop.taskIndex} removeTaskHandler={removeTaskHandler} />
            </div>
        </div>
    );
};