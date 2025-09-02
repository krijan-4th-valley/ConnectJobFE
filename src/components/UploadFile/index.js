import React, { useRef, useContext, useCallback, useState } from "react";
import { FileDrop } from "react-file-drop";
import classNames from "classnames";
import { toast } from "react-toastify";
import { API, Auth } from "aws-amplify";
import * as R from "ramda";
import Spinner from "react-bootstrap/Spinner";

import FilePickerContext from "~/context/FilePicker";
import styles from "./UploadFile.module.scss";
import { putFile } from "~/services/postData";

const UploadFile = (props) => {
  const { label, id } = props;
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const { cvFiles, setCVFiles } = useContext(FilePickerContext);
  const inputFile = useRef(null);

  const upload = useCallback(async (filePick) => {
    try {
      const replaceFile = (it) => {
        if (it.id === id) {
          it.file = filePick;
        }
        return it;
      };
      const newList = R.map(replaceFile, cvFiles);
      setCVFiles(newList);
      let file64 = await toBase64(filePick);
      const fileContent = file64.split(",")[1];
      const fileExtension = filePick.name.split(".").pop();
      const res = await putFile(
        27,
        "Candidate",
        `{"externalID" : "CV1", "fileContent" : "${fileContent}", "fileType" : "SAMPLE", "name" : "${filePick.name}", "contentType" : "${filePick.type}", "fileExtension" : ".${fileExtension}", "type" : "CV"}`
      );
    } catch (error) {
      toast.error(error?.errors[0]?.message ?? "", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      console.log(error);
    }
  }, []);

  const handleTargetClick = () => {
    inputFile.current.click();
  };

  const handleDrop = (files, event) => {
    let fileName = files[0].name;
    if (files.length > 1) {
    } else if (
      fileName.endsWith(".docx") ||
      fileName.endsWith(".doc") ||
      fileName.endsWith(".pdf") ||
      fileName.endsWith(".txt")
    ) {
      upload(files[0]);
    } else {
    }
  };

  const handleChange = async (event) => {
    event.stopPropagation();
    event.preventDefault();
    var filePick = event.target.files[0];
    upload(filePick);
  };

  return (
    <div className={styles.container}>
      <div className={classNames(styles.formatWrapper)}>
        <div
          className={classNames(styles.format)}
        >{`Supported file formats`}</div>
        <img
          className={styles.question}
          src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/apply-job/icon_question.svg`}
          alt="icon_question.svg"
        />
      </div>
      <FileDrop onTargetClick={handleTargetClick} onDrop={handleDrop}>
        <div className={styles.uploadSpaceWrapper}>
          <div className={styles.uploadSpaceTitle}>{label}</div>
          <div className={styles.uploadSpace}>
            <img
              className={styles.iconUpload}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/apply-job/icon_upload.svg`}
              alt="icon_upload.svg"
            />
            <div className={styles.uploadSpaceGuide}>
              <div className={styles.uploadGuideTop}>
                {props?.file?.name ?? "Selected file to Upload"}
              </div>
              <div className={styles.uploadGuideBot}>
                {"Drag your CV here or click to upload"}
              </div>
              <input
                onChange={handleChange}
                type="file"
                accept=".pdf,.docx,.doc,.txt"
                id="file"
                ref={inputFile}
                style={{ display: "none" }}
              />
            </div>
          </div>
        </div>
      </FileDrop>
    </div>
  );
};

export default UploadFile;
