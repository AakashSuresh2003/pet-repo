import React, { useEffect } from "react";
import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/Footer";

const App = () => {
  // Initialize plug SDK once if available
  useEffect(() => {
    try {
      if (window?.plugSDK?.init) {
        window.plugSDK.init({
          app_id:
            "DvRvStPZG9uOmNvcmU6ZHZydi11cy0xOmRldm8vMTFBTFVhWUVKVjpwbHVnX3NldHRpbmcvMV9ffHxfXzIwMjUtMDEtMTUgMTU6MTk6MjguMDg2MTI1MTIyICswMDAwIFVUQw==xlxendsDvRv",
        });
      }
    } catch (e) {
      console.warn("plugSDK init failed", e);
    }
  }, []);

  return (
    <>
      <Header />
      <main>
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
    </>
  );
};

export default App;
