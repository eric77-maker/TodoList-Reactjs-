import styles  from './MoveTaskDownBtn.module.css';





export default function MoveTaskDown(prop){
    return(
        <button onClick={() =>prop.moveTaskDownHandler(prop.taskIndex)} className={styles.btn}>Down</button>
    );
};