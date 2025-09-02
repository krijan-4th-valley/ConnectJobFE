import classNames from "classnames";
import Header from "~/components/Cjj24/Header";
import IconBar from "~/components/Cjj24/IconBar";
import OtherServices from "~/components/Cjj24/OtherServices";
import Service from "~/components/Cjj24/Service";
import Service2 from "~/components/Cjj24/Service2";
import Supplier from "~/components/Cjj24/Supplier";
import Welcome from "~/components/Cjj24/Welcome";
import Footer from "~/components/Footer";
import styles from "./cjj24.module.scss";
// import "./reset.module.scss";

export default function Cjj24() {
  return (
    <>
      <Header />
      <div className={classNames(styles.information)}>
        <a
          href="https://job.connectiu.com/job-event/international_student_studying_in_japan"
          target="_blank"
        >
          こちらのイベントの応募受付は終了しました。
          <br />
          現在応募受付中のイベント・選考会はこちら
        </a>
      </div>
      <div className={classNames(styles.index)}>
        <Welcome />

        {/* <Service /> */}
        <Service2 />
        <Supplier />
        <OtherServices />
      </div>

      <Footer />
      <IconBar />
    </>
  );
}
