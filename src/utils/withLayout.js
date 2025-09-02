import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "~/components/Footer";
import Header from "~/components/Header";
import MobileNav from "~/components/MobileNav";

const withLayout = (
  WrappedComponent,
  headerType = "normal",
  ProfileType = "normal",
  footerType = "normal"
) => {
  return (props) => {
    return (
      <div
        style={{ display: "flex", flexDirection: "column", minHeight: "160vh" }}
      >
        <ToastContainer />
        {headerType === "no_header" && <></>}
        {(headerType === "normal" || headerType === "overlay") && <Header />}
        <div style={{ flex: 1 }}>
          <MobileNav ProfileType={ProfileType} />
          <WrappedComponent {...props} />
        </div>
        {footerType !== "no_footer" && (
          <Footer style={{ position: "fixed", bottom: 0, left: 0, right: 0 }} />
        )}
      </div>
    );
  };
};

export default withLayout;
