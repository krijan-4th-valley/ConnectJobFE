import classNames from "classnames";
import Header from "~/components/Cjj24/Header";
import IconBar from "~/components/Cjj24/IconBar";
import OtherServices from "~/components/Cjj24/OtherServices";
import Service2 from "~/components/Cjj24/Service2";
import Internship from "~/components/Cjj25/Internship";
import Selection from "~/components/Cjj25/Selection";
import Seminar from "~/components/Cjj25/Seminar";
import TopHeader from "~/components/Cjj25/TopHeader";
import Footer from "~/components/Footer";
import styles from "./cjj24.module.scss";
// import "./reset.module.scss";

export default function Cjj25() {
  return (
    <>
      <Header />
      <div className={classNames(styles.index)}>
        <TopHeader />
        <Internship />
        <Seminar />
        <Selection />
        <Service2 />
        <OtherServices />
      </div>

      <Footer />
      <IconBar />
    </>
  );
}
