import classnames from "classnames";
import { useContext } from "react";
import { toast } from "react-toastify";
import { AiOutlineDownload } from "react-icons/ai";
import UserContext from "~/context/UserContext";
import { getListEntityFiles } from "~/services/getdata";

const FormDownloadFile = (props) => {
  const { item } = props;
  const { attributes } = useContext(UserContext);

  const getFileByUpload = async () => {
    let getFile = await getListEntityFiles({
      entityId: attributes.id,
      entityType: "Candidate",
      fileType: item,
    });
    let promise = Promise.resolve(getFile);
    return promise;
  };

  const files = () => {
    const filePromise = getFileByUpload();
    filePromise.then((arr) => {
      console.log(arr);
      if (arr.listfiles[0]) {
        let a = arr.listfiles[0];
        let download = arr.name[0];
        let b = new Blob([a], { type: "application/octet-stream" });
        let reader = new FileReader();
        reader.readAsDataURL(b);
        let link = document.createElement("a");
        link.download = download;
        link.href = a;
        link.click();
      } else {
        toast.error("No file has been uploaded", {
          position: toast.POSITION.TOP_RIGHT,
          style: { marginTop: "40px" },
        });
      }
    });
  };

  return (
    <button
      onClick={() => files()}
      className={classnames("btn")}
      style={{ margin: "5px 0px 0px 10px " }}
    >
      <AiOutlineDownload size={30} />
    </button>
  );
};
export default FormDownloadFile;
