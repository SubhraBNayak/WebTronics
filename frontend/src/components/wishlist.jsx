// import useWhishlistStore from "../store/whishliststore";

// function WishlistItem({ item }) {
//   const { updateQuantity, removeFromCart } = useWhishlistStore();

//   return (
//     <div className="flex items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-lg shadow">
//       <img
//         src={item.image}
//         alt={item.name}
//         className="w-24 h-24 object-cover rounded"
//       />

//       <div className="flex-1">
//         <h3 className="text-lg font-semibold dark:text-white">
//           {item.name}
//         </h3>
//         <p className="text-indigo-600 font-bold">
//           ${item.price}
//         </p>
//       </div>

//       <div className="flex items-center gap-2">
//         <button
//           onClick={() => updateQuantity(item._id, item.quantity - 1)}
//           disabled={item.quantity <= 1}
//           className="px-3 py-1 bg-gray-200 dark:bg-gray-700 dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-600"
//         >
//           -
//         </button>

//         <span className="w-8 text-center dark:text-white">
//           {item.quantity}
//         </span>

//         <button
//           onClick={() => updateQuantity(item._id, item.quantity + 1)}
//           className="px-3 py-1 bg-gray-200 dark:bg-gray-700 dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-600"
//         >
//           +
//         </button>
//       </div>

//       <button
//         onClick={() => removeFromCart(item._id)}
//         className="text-red-500 hover:text-red-700 ml-4"
//       >
//         Remove
//       </button>
//     </div>
//   );
// }

// export default WishlistItem;