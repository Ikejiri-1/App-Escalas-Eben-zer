import styles from "./app.module.css";
import { Aside } from "./components/Aside";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Main } from "./components/Main";

function App() {
  return (
    <div className={styles.container}>
      <Header />
      <Aside />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
