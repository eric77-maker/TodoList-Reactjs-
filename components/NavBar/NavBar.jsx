import style from './NavBar.module.css';
import {useRef, useEffect} from 'react';
import AddTaskBtn from '../AddTaskBtn/AddTaskBtn';



export default function NavBar(prop){
    const searchTaskInputRef = useRef(null);

    useEffect(() =>{
        searchTaskInputRef.current.focus();
    }, []);

    return(
        <nav className={style.navBar}>
            <input type="text" ref={searchTaskInputRef} className={style.navInput} placeholder='enter task here!'/>
            <AddTaskBtn totalTasksNotCompletedRef={prop.totalTasksNotCompletedRef} setTasks={prop.setTasks} searchTaskInput={searchTaskInputRef}/>
        </nav>
    );
};