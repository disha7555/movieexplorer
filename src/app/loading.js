import styles from "@/app/styles/spinner.module.css";

export default function Loading() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner}>
        <div className={styles.ldio}>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
  );
}