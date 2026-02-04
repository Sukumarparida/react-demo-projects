import styles from "./Display.module.css";
const display =({displayval}) =>{
    return<>
      <input className={styles.display} type="text" value={displayval} readOnly/>
    </>
}
export default display;