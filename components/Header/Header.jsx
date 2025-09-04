import style from './Header.module.css';





export default function Header(prop){
    return(
        <div className={style.container}>
            <h1 className={style.title}>
                ToDoList
            </h1> 
        </div>
    );
};