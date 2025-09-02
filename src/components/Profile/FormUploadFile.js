import classnames from "classnames";
import Image from "next/image";
import { useContext, useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import Spinner from "react-bootstrap/Spinner";
import Files from "react-butterfiles";
import { FaTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import FormDownloadFile from "~/components/Profile/FormDownloadFile";
import UserContext from "~/context/UserContext";
import { getListEntityFiles } from "~/services/getdata";
import {
  deletePreFile,
  deletePreFilePhnxDb,
  putFile,
  putFilePhnxDb,
} from "~/services/postData";
import styles from "./styles.module.scss";

const FormUploadFile = (props) => {
  const { item } = props;
  const { guid, attributes } = useContext(UserContext);
  const [fileName, setFileName] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [pdfLink, setPdfLink] = useState();
  const [visibleModal, setVisibleModal] = useState(false);

  const handleButtonClick = () => {
    setVisibleModal(true);
  };

  const handleCloseModal = () => {
    setVisibleModal(false);
  };

  let fileTypeIdPhnx = "";
  if (item.match(/EN/)) {
    fileTypeIdPhnx = 415;
  } else if (item.match(/JP/)) {
    fileTypeIdPhnx = 416;
  } else if (item.match(/ZH/)) {
    fileTypeIdPhnx = 417;
  } else if (item.match(/Other/)) {
    fileTypeIdPhnx = 418;
  } else if (item.match(/Other/)) {
    fileTypeIdPhnx = 419;
  } else if (item.match(/Other/)) {
    fileTypeIdPhnx = 420;
  }

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const getFileByUpload = () => {
    let getFile = getListEntityFiles({
      entityId: attributes.id,
      entityType: "Candidate",
      fileType: item,
    });

    return getFile;
  };

  const uploadingFile = async (selectedFile) => {
    console.log("uploadingFile... ", {
      selectedFile,
      name: selectedFile.name,
      type: selectedFile.type,
    });
    try {
      // upload a file
      let file64 = await toBase64(selectedFile.src.file);
      const fileContent = file64.split(",")[1];
      const fileExtension = selectedFile.name.split(".").pop();
      let nameFileUpload = selectedFile.src.file.name;
      const fileBhType = item;
      const regex = /^[a-zA-Z]+_[a-zA-Z]/;
      let result = regex.test(nameFileUpload);
      if (result) {
        await putFile(
          attributes.id,
          "Candidate",
          `{"externalID" : "CV1", "fileContent" : "${fileContent}", "fileType" : "SAMPLE", "name" : "${nameFileUpload}", "contentType" : "${selectedFile.type}", "fileExtension" : ".${fileExtension}", "type" : "${fileBhType}"}`
        );

        await putFilePhnxDb(guid, fileTypeIdPhnx, nameFileUpload, file64);
        return selectedFile.name;
      } else {
        toast.error(
          "Please name CV that starts from '<first name>_<last name>' (e.g., John_Smith.pdf)",
          {
            position: toast.POSITION.TOP_RIGHT,
            style: { marginTop: "40px" },
          }
        );
      }
    } catch (error) {
      console.log("uploadingFile...", error?.message);
    }
  };

  const handleFilePicker = async (listFiles) => {
    setIsLoading(true);
    try {
      let promises = listFiles.map((file) => uploadingFile(file));

      const nameFiles = await Promise.all(promises);

      if (nameFiles[0] !== undefined) {
        console.log("handleFilePicker...", nameFiles);
        setIsLoading(false);
        setFileName(nameFiles[0]);
        toast.success("Uploaded successfully", {
          position: toast.POSITION.TOP_RIGHT,
          style: { marginTop: "40px" },
        });
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      toast.error(error?.message ?? "", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      console.log("handleFilePicker...", error?.message);
    }
  };

  //delete button of the just uploaded
  const deleteFileButton = async () => {
    getFileByUpload().then(async (arr) => {
      await deletePreFile({
        entityId: attributes.id,
        entityType: "Candidate",
        fileId: arr.id[0],
      });
    });
  };

  const deleteFilePhnxDbButton = async () => {
    await deletePreFilePhnxDb({
      guid: guid,
      fileTypeId: fileTypeIdPhnx,
    });
  };

  const handleDeleteButton = async () => {
    setIsLoading(true);
    try {
      await deleteFileButton();
      await deleteFilePhnxDbButton();
      setIsLoading(false);
      setFileName(undefined);
      setVisibleModal(false);
      toast.success("Deleted successfully", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
    } catch (error) {
      console.log(error.errors);
      toast.error(error?.message ?? "", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      console.log("handleDelete...", error?.message);
    }
  };

  const buttonSelectFile = ({ browseFiles, getDropZoneProps }) => {
    return (
      <>
        <div {...getDropZoneProps}>
          {isLoading ? (
            <div className={classnames("mt-1", "text-right")}>
              <Spinner animation="border" variant="primary" />
            </div>
          ) : (
            <>
              <button
                onClick={browseFiles}
                className={classnames("btn", "mb-2", styles.btnUpload)}
                disabled={isLoading}
              >
                <Image
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/documentUpload/DocumentUploadIcon.png`}
                  alt="document-upload"
                  layout="fixed"
                  width={30}
                  height={30}
                />
              </button>
            </>
          )}
        </div>
      </>
    );
  };

  useEffect(() => {
    setIsLoading(true);
    const filePromise = getFileByUpload();
    filePromise.then((arr) => {
      if (arr.listfiles[0]) {
        let a = arr.listfiles[0];
        let download = arr.name[0];
        let b = new Blob([a], { type: "application/octet-stream" });
        let reader = new FileReader();
        reader.readAsDataURL(b);
        let link = document.createElement("a");
        link.download = download;
        link.href = a;
        setPdfLink(a);
        setFileName(download);
        setIsLoading(false);
      } else {
        setIsLoading(false);

        if (Object.keys(attributes).length > 0 && arr.length === 0) {
          toast.error("No file has been uploaded", {
            position: toast.POSITION.TOP_RIGHT,
            style: { marginTop: "40px" },
          });
        }
      }
    });
    return () => {
      setIsLoading(false);
    };
  }, [JSON.stringify(attributes)]);

  return (
    <>
      <>
        {visibleModal && (
          <Modal show={visibleModal} onHide={handleCloseModal} centered>
            <Modal.Header closeButton>
              <Modal.Title>Deletion Confirmation</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you sure you want to delete your CV?</Modal.Body>
            <Modal.Footer>
              <Button
                variant="secondary"
                style={{ width: "25%" }}
                onClick={handleDeleteButton}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div>
                    <Spinner animation="border" variant="primary" />
                  </div>
                ) : (
                  <> Yes, Delete</>
                )}
              </Button>
              <Button variant="primary" onClick={handleCloseModal}>
                Cancel
              </Button>
            </Modal.Footer>
          </Modal>
        )}
      </>
      {!fileName && (
        <div className={classnames(styles.groupBtnSaveApply)}>
          <div className={classnames(styles.btnUpload)}>
            <Files
              multiple={true}
              maxSize={"1.5mb"}
              multipleMaxSize={"1.5mb"}
              accept={[
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                ".docx",
                "application/msword",
                ".doc",
                "application/pdf",
                ".pdf",
              ]}
              onSuccess={handleFilePicker}
              onError={(errors) => {
                toast.error("File size exceeded 1.5MB", {
                  position: toast.POSITION.TOP_RIGHT,
                  style: { marginTop: "40px" },
                });
                console.log("onError...", errors);
              }}
            >
              {buttonSelectFile}
            </Files>
          </div>
        </div>
      )}
      {fileName && (
        // <div className={classnames(styles.groupBtnSaveApply)}>
        <div className="container">
          <div
            className="row"
            style={{ marginRight: "0px", marginLeft: "0px" }}
          >
            <div className={classnames("col-6", "col-md-6", styles.btnPreview)}>
              <FormDownloadFile item={item} />
            </div>

            <div className={classnames("col-6", "col-md-6", styles.btnDelete)}>
              <button
                className={classnames("btn", styles.btnDelete)}
                disabled={isLoading}
                onClick={() => handleButtonClick()}
              >
                <FaTrashAlt size={20} />
              </button>
            </div>
          </div>
        </div>
        // </div>
      )}
    </>
  );
};

export default FormUploadFile;