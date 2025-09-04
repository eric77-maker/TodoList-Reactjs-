import style from './MoveTaskUpBtn.module.css';





export default function MoveTaskUp(prop){
    return(
        <button onClick={() =>prop.moveTaskUpHandler(prop.taskIndex)} className={style.btn}>Up</button>
    );
};