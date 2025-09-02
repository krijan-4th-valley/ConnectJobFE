// import { useEffect, useState } from "react";
// import { getBhSessionToken } from "~/services/bhSesion";

// export default function useBhSessionTest() {
//   const [bhRestToken, setBhRestToken] = useState();
//   useEffect(() => {
//     const getData = async () => {
//       const { BhRestToken, authMode } = await getBhSessionToken();
//       console.log("useBhSessionTest... bhRestToken: ", bhRestToken);
//       setBhRestToken(bhRestToken);
//     };

//     getData();
//   }, []);
//   return { bhRestToken };
// }
