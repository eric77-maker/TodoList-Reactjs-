import style from './RemoveTaskBtn.module.css';





export default function RemoveTask(prop){
    return(
        <button onClick={() =>prop.removeTaskHandler(prop.taskIndex)} className={style.btn}>Remove</button>
    );
};