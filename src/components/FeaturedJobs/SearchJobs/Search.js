// import React, { useState } from "react";
// import { BsSearch } from "react-icons/bs";
// import { searchJobOrder } from "~/services/searchJob";

// const Search = ({ customText7 }) => {
//   const [products, setProducts] = useState(null);
//   const [searchVal, setSearchVal] = useState(null);

//   const filters = [
//     { key: "isOpen", value: true },

//     { key: "customText24", value: "mid career-business" },
//   ];
//   //   function to search jobs
//   async function handleSearchClick() {
//     let parentOrderId = undefined;
//     let customText24 = "mid career-business";
//     if (searchVal === "") {
//       setProducts(null);
//       return;
//     }

//     try {
//       const res = await searchJobOrder(
//         parentOrderId,
//         filters,
//         "customText24",
//         900,
//         0
//       ); // Assuming 'name' is the field you need
//       //   const filteredProducts = res.data.listJobOrder.items.filter((item) =>
//       //     item.name.toLowerCase().includes(searchVal.toLowerCase())
//       //   );
//       console.log("filteredProducts", res);
//       setProducts(null);
//     } catch (error) {
//       console.error("Error searching job orders:", error);
//       // Handle error
//     }
//   }
//   return (
//     <>
//       <div>
//         {" "}
//         <input onChange={(e) => setSearchVal(e.target.value)}></input>
//         {console.log("serachval", searchVal)}
//         <BsSearch onClick={handleSearchClick} />
//       </div>
//       {products}
//     </>
//   );
// };

// export default Search;
