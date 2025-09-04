import Header from './Header/Header';
import NavBar from './NavBar/NavBar';
import Task from './Task/Task';
import { useState, useRef } from 'react';


//renders all components of the todolist project.
export default function ToDoList(){
    const [tasks, setTasks] = useState([
        {completed: false, task: "code today"}
    ]);

    const totalTasksNotCompletedRef = useRef(tasks.length);

    return(
        <div className='container'>
           <Header />
           <div className='bodyDiv'>
                {tasks.length > 0 && totalTasksNotCompletedRef.current > 0 && <p className='totalTasks'>There are {totalTasksNotCompletedRef.current}/{tasks.length} {tasks.length > 1? 'tasks' : 'task'} to perform today</p>}
                {tasks.length < 1 && <p className='totalTasks'>There is no task to perform today</p>}
                {tasks.length > 0 && totalTasksNotCompletedRef.current < 1 && <p className='totalTasks'>Completed all tasks today!</p>}
                <NavBar totalTasksNotCompletedRef={totalTasksNotCompletedRef} setTasks={setTasks} />
                <div className='mainContent'>
                    <div className='tasksDiv'>
                        {tasks.map(
                            (task, i)=> <Task totalTasksNotCompletedRef={totalTasksNotCompletedRef} task={task} tasks={tasks} setTasks={setTasks} taskIndex={i} key={i} />)
                        }
                    </div>
                </div> 
           </div>
        </div>
    );
};