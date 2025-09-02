import Image from "next/image";
import styles from "./aboutMe.module.css";

export default function AboutMe() {
  return (
    <div className={styles.aboutMeContainer}>
      <div className={styles.contentAboutMe}>
        <div>
          <Image
            src="/images/duda.png"
            alt="Foto de Maria Eduarda Reis"
            width={500}
            height={500}
            className={styles.imageMe}
          />
        </div>

        <div className={styles.categoriesSection}>
             <h2>Maria Eduarda Reis</h2>
          <div className={styles.categories}>
            <div className={styles.category}>
              <h2 className={styles.miniLogo}>TDS2</h2>
            </div>

            <div className={styles.category}>
              <h2 className={styles.miniLogo}>SENAI</h2>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.text}>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s
        </p>
      </div>
    </div>
  );
}
