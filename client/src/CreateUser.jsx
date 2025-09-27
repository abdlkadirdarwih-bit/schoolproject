
// // 1
// import React, { useState }  from "react";
// import axios from 'axios'
// import {useNavigate} from 'react-router-dom'

// function CreateUser() {  const [imageId,setImageId] = useState()
// const [productName,setProductName] = useState()
// const [productPrice,setProductPrice] = useState()
// const [productQuantity,setProductQuantity] = useState()
//   const [category, setCategory] = useState("");
// const [count, setCount] = useState(1);
// const [unit, setUnit] = useState("pcs");      // وحدة المنتج

//   const [isNewProduct, setIsNewProduct] = useState(false);   // ✅ جديد أو لا

// const navigate=useNavigate()
// const submit = (e) => {
//   e.preventDefault();
//   axios.post("http://localhost:3001/createUser", {imageId,productName,productPrice,productQuantity,category,
//    count,unit,         

//       isNewProduct    // ✅ أرسلها للسيرفر

//   })
//   .then(result => {
//     console.log(result)
//       setProductName(prev => [...prev, result.data]);

//     // navigate('/')
//         navigate('/talab8') // ارجع على الصفحة اللي تعرض المنتجات

//  })
//     .catch(err => console.log(err))

// }

//   return (
//        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
//  <div className="w-50 bg-white rounded p-3">
//   <form onSubmit={submit}>
//     <h2>Add User</h2>
//     <div className="mb-2">
//       <label htmlFor="">ProductName</label>
//       <input type="text" placeholder="Enter Name" className="form-control"
//         onChange={(e) => setProductName(e.target.value)}/>
//     </div>

//    <div className="mb-2">
//       <label htmlFor="">ProductPrice</label>
//       <input type="text" placeholder="Enter Email" className="form-control"
//               onChange={(e) => setProductPrice(e.target.value)}/>

//     </div>
// <div className="mb-2">
//   <label>وحدة المنتج</label>
//   <select value={unit} onChange={e => setUnit(e.target.value)} className="form-control">
//     <option value="pcs">قطعة</option>
//     <option value="kg">كيلو</option>
//   </select>
// </div>

//        <div className="mb-2">
//       <label htmlFor="">ProductQuantity</label>
//       <input type="text" placeholder="Enter ProductQuantity" className="form-control"
//                     onChange={(e) => setProductQuantity(e.target.value)}/>

//     </div>
//     <div className="mb-2">
//       <label htmlFor="">ImageId</label>
//       <input type="text" placeholder="Enter ImageId" className="form-control"
//                     onChange={(e) => setImageId(e.target.value)}/>

//     </div>
    
// {/* <div className="mb-2">
//   <label htmlFor="">Count</label>
//   <input
//     type="number"
//     min="1"
//     placeholder="Enter Count"
//     className="form-control"
//     onChange={(e) => setCount(Number(e.target.value))}
//   />
// </div> */}
//     <div className="mb-2 form-check">
//             <input
//               type="checkbox"
//               className="form-check-input"
//               checked={isNewProduct}
//               onChange={(e) => setIsNewProduct(e.target.checked)} />
//             <label className="form-check-label">منتج جديد</label>
//           </div>
//      {/* <div>  <select onChange={e => setCategory(e.target.value)}>
//         <option value="">اختر الفئة</option>
//         <option value="خضار وفواكه">خضار وفواكه</option>
//         <option value="معجنات">معجنات</option>
//         <option value="مشروبات">مشروبات</option>
//       </select></div> */}
// <select value={category} onChange={e => setCategory(e.target.value)}>


//   <option value="">اختر الفئة</option>
//   <option value="خضار وفواكه">خضار وفواكه</option>
//   <option value="معجنات">معجنات</option>
//   <option value="مشروبات">مشروبات</option>
// </select>

//     <button className="btn btn-success"> Sumbit</button>
//   </form>
//   </div>
//   </div>
//   )
// }
// export default CreateUser;


import React, { useState }  from "react";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function CreateEvent() {
  // const [imageId,setImageId] = useState()
  const [mainImage, setMainImage] = useState("");
  const [images, setImages] = useState([""]);

const [date,setDate] = useState()
const [place,setPlace] = useState()
const [title ,setTitle] = useState()
const [ text,setText] = useState()

  // const [isNewProduct, setIsNewProduct] = useState(false);   // ✅ جديد أو لا
// const handleImageChange = (index, value) => {
//   const newImages = [...images];
//   newImages[index] = value;
//   setImages(newImages);
// };
const navigate=useNavigate()
const submit = (e) => {
  e.preventDefault();
  axios.post("http://localhost:3001/createEvent", {mainImage,
images,date,place,title,text,

          // ✅ أرسلها للسيرفر

  })
  .then(result => {
    // console.log(result)
        console.log("✅ Added successfully:", result.data); // 👈 check here

      // setTitle(prev => [...prev, result.data]);

    // navigate('/')
        navigate('/eventsch') // ارجع على الصفحة اللي تعرض المنتجات

 })
    .catch(err => console.log(err))

}

  return (
       <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
 <div className="w-50 bg-white rounded p-3">
  <form onSubmit={submit}>
    <h2>Add Event</h2>
    <div className="mb-2">
      <label htmlFor="">date</label>
      <input type="text" placeholder="Enter Name" className="form-control"
        onChange={(e) => setDate(e.target.value)}/>
    </div>

   <div className="mb-2">
      <label htmlFor="">place</label>
      <input type="text" placeholder="Enter place" className="form-control"
              onChange={(e) => setPlace(e.target.value)}/>

    </div>
{/* <div className="mb-2">
  <label>وحدة المنتج</label>
  <select value={unit} onChange={e => setUnit(e.target.value)} className="form-control">
    <option value="pcs">قطعة</option>
    <option value="kg">كيلو</option>
  </select>
</div> */}

       <div className="mb-2">
      <label htmlFor="">title </label>
      <input type="text" placeholder="Enter title " className="form-control"
                    onChange={(e) => setTitle(e.target.value)}/>

    </div>
           <div className="mb-2">
      <label htmlFor=""> text</label>
      <input type="text" placeholder="Enter text" className="form-control"
                    onChange={(e) => setText(e.target.value)}/>

    </div>
    {/* <div className="mb-2">
      <label htmlFor="">ImageId</label>
      <input type="text" placeholder="Enter ImageId" className="form-control"
                    onChange={(e) => setImageId(e.target.value)}/>

    </div> */}
    <div className="mb-2">
  <label>Main Image</label>
  <input
    type="text"
    placeholder="Enter main image URL"
    className="form-control"
    value={mainImage}
    onChange={(e) => setMainImage(e.target.value)}
  />
</div>
    {/* <div className="mb-2">
  <label>Image 1</label>
  <input
    type="text"
    placeholder="Enter first image URL"
    className="form-control"
    value={images[0]}
    onChange={(e) => handleImageChange(0, e.target.value)}
  />
</div>

<div className="mb-2">
  <label>Image 2</label>
  <input
    type="text"
    placeholder="Enter second image URL"
    className="form-control"
    value={images[1]}
    onChange={(e) => handleImageChange(1, e.target.value)}
  />
</div> */}
    
{/* {images.map((img, idx) => (
  <div className="mb-2" key={idx}>
    <label>Image {idx + 1}</label>
    <input
      type="text"
      placeholder={`Enter image ${idx + 1} URL`}
      className="form-control"
      value={img}
      onChange={(e) => {
        const newImages = [...images];
        newImages[idx] = e.target.value;
        setImages(newImages);
        
      }}
      
    />
      </div>

))} */}

<button
  type="button"
  className="btn btn-sm btn-primary"
  onClick={() => setImages([...images, ""])}
>
  + Add Image
</button>

{images.map((img, idx) => (
  <div className="mb-2" key={idx}>
    <label>Image {idx + 1}</label>
    <input
      type="text"
      placeholder={`Enter image ${idx + 1} URL`}
      className="form-control"
      value={img}
      onChange={(e) => {
        const newImages = [...images];
        newImages[idx] = e.target.value;
        setImages(newImages);
      }}
    />
    <button
      type="button"
      className="btn btn-sm btn-danger"
      onClick={() => setImages(images.filter((_, i) => i !== idx))}
    >
      Remove
    </button>
  </div>
))}


{/* <div className="mb-2">
  <label>Image 3</label>
  <input
    type="text"
    placeholder="Enter third image URL"
    className="form-control"
    value={imageId[2]}
    onChange={(e) => handleImageChange(2, e.target.value)}
  />
</div> */}

{/* <div className="mb-2">
  <label>Image 3</label>
  <input
    type="text"
    placeholder="Enter third image URL"
    className="form-control"
    value={imageId[3]}
    onChange={(e) => handleImageChange(3, e.target.value)}
  />
</div> */}
{/* <div className="mb-2">
  <label htmlFor="">Count</label>
  <input
    type="number"
    min="1"
    placeholder="Enter Count"
    className="form-control"
    onChange={(e) => setCount(Number(e.target.value))}
  />
</div> */}
    {/* <div className="mb-2 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={isNewProduct}
              onChange={(e) => setIsNewProduct(e.target.checked)} />
            <label className="form-check-label">منتج جديد</label>
          </div> */}
     {/* <div>  <select onChange={e => setCategory(e.target.value)}>
        <option value="">اختر الفئة</option>
        <option value="خضار وفواكه">خضار وفواكه</option>
        <option value="معجنات">معجنات</option>
        <option value="مشروبات">مشروبات</option>
      </select></div> */}


    <button className="btn btn-success"> Sumbit</button>
  </form>
  </div>
  </div>
  )
}
export default CreateEvent;







// 2
// import React, { useState }  from "react";
// import axios from 'axios'
// import {useNavigate} from 'react-router-dom'

// function CreateUser() {
//   const [imageId,setImageId] = useState()
// const [date,setDate] = useState()
// const [place,setPlace] = useState()
// const [title ,setTitle] = useState()
// const [ text,setText] = useState()

//   const [category, setCategory] = useState("");
// const [count, setCount] = useState(1);
// const [unit, setUnit] = useState("pcs");      // وحدة المنتج

//   const [isNewProduct, setIsNewProduct] = useState(false);   // ✅ جديد أو لا

// const navigate=useNavigate()
// const submit = (e) => {
//   e.preventDefault();
//   axios.post("http://localhost:3001/createUser", {imageId,date,place,title, text,

//           // ✅ أرسلها للسيرفر

//   })
//   .then(result => {
//     console.log(result)
//       setTitle(prev => [...prev, result.data]);

//     // navigate('/')
//         navigate('/eventsch') // ارجع على الصفحة اللي تعرض المنتجات

//  })
//     .catch(err => console.log(err))

// }

//   return (
//        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
//  <div className="w-50 bg-white rounded p-3">
//   <form onSubmit={submit}>
//     <h2>Add User</h2>
//     <div className="mb-2">
//       <label htmlFor="">date</label>
//       <input type="text" placeholder="Enter Name" className="form-control"
//         onChange={(e) => setDate(e.target.value)}/>
//     </div>

//    <div className="mb-2">
//       <label htmlFor="">place</label>
//       <input type="text" placeholder="Enter place" className="form-control"
//               onChange={(e) => setPlace(e.target.value)}/>

//     </div>
// <div className="mb-2">
//   <label>وحدة المنتج</label>
//   <select value={unit} onChange={e => setUnit(e.target.value)} className="form-control">
//     <option value="pcs">قطعة</option>
//     <option value="kg">كيلو</option>
//   </select>
// </div>

//        <div className="mb-2">
//       <label htmlFor="">title </label>
//       <input type="text" placeholder="Enter title " className="form-control"
//                     onChange={(e) => setTitle(e.target.value)}/>

//     </div>
//            <div className="mb-2">
//       <label htmlFor=""> text</label>
//       <input type="text" placeholder="Enter text" className="form-control"
//                     onChange={(e) => setText(e.target.value)}/>

//     </div>
//     <div className="mb-2">
//       <label htmlFor="">ImageId</label>
//       <input type="text" placeholder="Enter ImageId" className="form-control"
//                     onChange={(e) => setImageId(e.target.value)}/>

//     </div>
    
// {/* <div className="mb-2">
//   <label htmlFor="">Count</label>
//   <input
//     type="number"
//     min="1"
//     placeholder="Enter Count"
//     className="form-control"
//     onChange={(e) => setCount(Number(e.target.value))}
//   />
// </div> */}
//     <div className="mb-2 form-check">
//             <input
//               type="checkbox"
//               className="form-check-input"
//               checked={isNewProduct}
//               onChange={(e) => setIsNewProduct(e.target.checked)} />
//             <label className="form-check-label">منتج جديد</label>
//           </div>
//      {/* <div>  <select onChange={e => setCategory(e.target.value)}>
//         <option value="">اختر الفئة</option>
//         <option value="خضار وفواكه">خضار وفواكه</option>
//         <option value="معجنات">معجنات</option>
//         <option value="مشروبات">مشروبات</option>
//       </select></div> */}
// <select value={category} onChange={e => setCategory(e.target.value)}>


//   <option value="">اختر الفئة</option>
//   <option value="خضار وفواكه">خضار وفواكه</option>
//   <option value="معجنات">معجنات</option>
//   <option value="مشروبات">مشروبات</option>
// </select>

//     <button className="btn btn-success"> Sumbit</button>
//   </form>
//   </div>
//   </div>
//   )
// }
// export default CreateUser;









// 1
// import React, { useState }  from "react";
// import axios from 'axios'
// import {useNavigate} from 'react-router-dom'
// // You want CreateUser.jsx to update this setProducts directly.
// // To do that, pass setProducts as a prop to CreateUser.
// function CreateUser({ setProducts }) {  // receive setProducts from parent
//   const [imageId, setImageId] = useState("");
//   const [productName, setProductName] = useState("");
//   const [productPrice, setProductPrice] = useState("");
//   const [productQuantity, setProductQuantity] = useState("");
//   const navigate = useNavigate();

//   const submit = (e) => {
//     e.preventDefault();

//     const newProduct = { imageId, productName, productPrice, productQuantity };

//     axios.post("http://localhost:3001/createUser", newProduct)
//       .then(res => {
//         console.log("✅ Added:", res.data);

//         // 1️⃣ Update Talab8 UI instantly
//         setProducts(prev => [...prev, res.data]);

//         // 2️⃣ Optional: navigate back
//         navigate('/talab8');
//                 // navigate('/');

//       })
//       .catch(err => console.log(err));
//   };

//   return (
//     <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
//       <div className="w-50 bg-white rounded p-3">
//         <form onSubmit={submit}>
//           <h2>Add Product</h2>
//           <input placeholder="Product Name" className="form-control" onChange={e => setProductName(e.target.value)} />
//           <input placeholder="Product Price" className="form-control" onChange={e => setProductPrice(e.target.value)} />
//           <input placeholder="Product Quantity" className="form-control" onChange={e => setProductQuantity(e.target.value)} />
//           <input placeholder="Image URL" className="form-control" onChange={e => setImageId(e.target.value)} />
//           <button className="btn btn-success">Submit</button>
//         </form>
//       </div>
//     </div>
//   );
// }
//  export default CreateUser;






// import React, { useState }  from "react";
// import axios from 'axios'
// import {useNavigate} from 'react-router-dom'
// function  CreateUser() {
// const [name,setName] = useState()
// const [email,setEmail] = useState()
// const [age,setAge] = useState()
// const navigate=useNavigate()

// const submit  = (e) => {
//   e.preventDefault();
//   axios.post("http://localhost:3001/create", {name,email,age})
//   .then(result => {
//     console.log(result)
//     navigate('/nn')
//  })
//     .catch(err => console.log(err))

// }
//   return (
//        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
//  <div className="w-50 bg-white rounded p-3">
//   <form onSubmit={submit}>
//     <h2>Add User</h2>
//     <div className="mb-2">
//       <label htmlFor="">Name</label>
//       <input type="text" placeholder="Enter Name" className="form-control"
//         onChange={(e) => setName(e.target.value)}/>
//     </div>

//    <div className="mb-2">
//       <label htmlFor="">Email</label>
//       <input type="text" placeholder="Enter Email" className="form-control"
//               onChange={(e) => setEmail(e.target.value)}/>

//     </div>

//        <div className="mb-2">
//       <label htmlFor="">Age</label>
//       <input type="text" placeholder="Enter Age" className="form-control"
//                     onChange={(e) => setAge(e.target.value)}/>

//     </div>
//     <button className="btn btn-success"> Sumbit</button>
//   </form>
//   </div>
//   </div>
//   )
// }
// export default CreateUser;






