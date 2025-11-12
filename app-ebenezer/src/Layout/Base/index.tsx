import { Outlet } from "react-router-dom";
import { Aside } from "../../components/Aside";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { Main } from "../../components/Main";
import styles from "./baselayout.module.css";

export const BaseLayout = () => {
  return (
    <>
      <div className={styles.container}>
        <Header />
        <Aside />
        <Main>
          <Outlet />
        </Main>
        <Footer />
      </div>
    </>
  );
};
