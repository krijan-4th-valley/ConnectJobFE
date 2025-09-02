import Link from "next/link";
import { Nav, NavDropdown } from "react-bootstrap";
import { AiFillSetting } from "react-icons/ai";
import { FaFileAlt, FaSignOutAlt, FaUser } from "react-icons/fa";
import { IoMdPerson } from "react-icons/io";
import styles from "./styles.module.scss";

const UserProfile = ({ handleLogout, ProfileType }) => {
  return (
    <>
      <div className="d-flex">
        <Nav className="ml-auto pl-4" style={{ marginTop: "-8px" }}>
          <NavDropdown
            alignRight
            title={<FaUser className={styles.userSVG} />}
            id="basic-nav-dropdown"
            className={styles.btnMenuUser}
          >
            {ProfileType !== "no_profile" && (
              <>
                <Link href="/profile">
                  <NavDropdown.Item href="/profile">
                    <span>
                      {" "}
                      <IoMdPerson />
                    </span>
                    <span>&nbsp;&nbsp;&nbsp; Profile</span>
                  </NavDropdown.Item>
                </Link>
                <Link href="/my-application">
                  <NavDropdown.Item href="/my-application">
                    <span>
                      {" "}
                      <FaFileAlt />
                    </span>
                    <span>&nbsp;&nbsp;&nbsp; My application</span>
                  </NavDropdown.Item>
                </Link>
                <Link href="/setting">
                  <NavDropdown.Item href="/setting">
                    <span>
                      {" "}
                      <AiFillSetting />
                    </span>
                    <span>&nbsp;&nbsp;&nbsp; Setting </span>
                  </NavDropdown.Item>
                </Link>
                <NavDropdown.Divider />{" "}
              </>
            )}
            <NavDropdown.Item onClick={() => handleLogout()}>
              <span>
                {" "}
                <FaSignOutAlt />
              </span>
              <span>&nbsp;&nbsp;&nbsp; Log out</span>
            </NavDropdown.Item>
          </NavDropdown>
        </Nav>
      </div>
    </>
  );
};

export default UserProfile;
