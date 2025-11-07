import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/header/Header";
import Footer from "./components/Footer";
import { useEffect } from "react";

const App = () => {

useEffect(() => {
  window.plugSDK.init({
    app_id: "DvRvStPZG9uOmNvcmU6ZHZydi11cy0xOmRldm8vMTFBTFVhWUVKVjpwbHVnX3NldHRpbmcvMV9ffHxfXzIwMjUtMDEtMTUgMTU6MTk6MjguMDg2MTI1MTIyICswMDAwIFVUQw==xlxendsDvRv",
  });
}, []);

  return (
    <>
      {/* <Header /> */}
      <Header />
      <main>
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
      <ToastContainer />
    </>
  );
};

export default App;
