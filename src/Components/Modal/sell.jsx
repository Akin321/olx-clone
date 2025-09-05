import React from 'react'
import Input from '../Input/Input';
import { ModalBody } from 'flowbite-react';
import { useState } from 'react';
import { Modal } from 'flowbite-react';
import { UserAuth } from '../Context/Auth';
import { addDoc,collection } from 'firebase/firestore';
import { fetchFromFirestore, fireStore } from '../Firebase/Firebase';
import close from '../../assets/close.svg';
import fileUpload from '../../assets/fileUpload.svg';
import loading from '../../assets/loading.gif'
import { Link } from 'react-router-dom';


const Sell = (props) => {    
    const {toggleModalSell,status, setItems}=props;
    const [title,setTitle] = useState('');
    const [category,setCategory] = useState('');
    const [price,setPrice] = useState('');
    const [description,setDescription] = useState('');
    const [image,setImage]=useState(null);
     const [submitting,setSubmitting] = useState(false)

    const auth = UserAuth();

    
    const handleImageUpload = (event)=>{
        if(event.target.files) setImage(event.target.files[0])
    }
  
    
    const handleSubmit = async (event)=>{
        event.preventDefault();
      
        if(!auth?.user){
            alert('Please login to continue');
            return;
        }

        setSubmitting(true)

         const readImageAsDataUrl =(file) =>{
            return new Promise((resolve,reject) =>{
                const reader = new FileReader();
                reader.onloadend = ()=>{
                    const imageUrl = reader.result
                    localStorage.setItem(`image_${file.name}`, imageUrl)
                    resolve(imageUrl)
                }
                reader.onerror = reject
                reader.readAsDataURL(file)
            })
        }

        let imageUrl = '';
        if(image){
            try {
                imageUrl = await readImageAsDataUrl(image)
                
            } catch (error) {
                console.log(error)
                alert('falied to read image');
                return;
                
            }
        }


        const trimmedTitle = title.trim();
        const trimmedCategory = category.trim();
        const trimmedPrice = price.trim();
        const trimmedDescription = description.trim();
  

        if(!trimmedTitle || !trimmedCategory ||!trimmedPrice || !trimmedDescription  ){
            alert('All fields are required');
            setSubmitting(false)
            return;
        }

        try {

            await addDoc(collection(fireStore, 'products'), {
                title,
                category,
                price,
                description,
                imageUrl,
                userId: auth.user.uid,
                userName: auth.user.displayName || 'Anonymous',
                createAt: new Date().toDateString(),
            });
            setImage(null);
            const datas=await fetchFromFirestore();
            setItems(datas);
            setTitle(null);
            setCategory(null);
            setPrice(null);
            setDescription(null);
         

      
            toggleModalSell();
            
        } catch (error) {
            console.log(error);
            alert('failed to add items to the firestore')
            
        }finally{
            setSubmitting(false)
        }

        

    }


  return (
    <div>
      
        <Modal  theme={{
             "content": {
                "base": "relative w-full p-4 md:h-auto",
                "inner": "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700"
            },
        }}  onClick={toggleModalSell} show={status}  className="bg-black"  position={'center'}  size="md" popup= {true}>
            <ModalBody  className="bg-white h-96 p-0 rounded-md"   onClick={(event) => event.stopPropagation()}>
                <img 
                onClick={()=>{
                    toggleModalSell();
                    setImage(null);
                }}
                className="w-6 absolute z-10 top-6 right-8 cursor-pointer"
                src={close} alt="" />
               
                <div className="p-6 pl-8 pr-8 pb-8">
                    <p  className="font-bold text-lg mb-3">Sell Item</p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Title */}
                    <div className="relative w-full">
                        <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600">
                        Title
                        </label>
                        <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter title"
                        className="w-full border border-gray-400 rounded-md p-3 focus:ring-2 focus:ring-teal-600 outline-none"
                        required
                        />
                    </div>

                    {/* Category */}
                    <div className="relative w-full">
                        <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600">
                        Category
                        </label>
                        <input
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder="Enter category"
                        className="w-full border border-gray-400 rounded-md p-3 focus:ring-2 focus:ring-teal-600 outline-none"
                        required
                        />
                    </div>

                    {/* Price */}
                    <div className="relative w-full">
                        <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600">
                        Price
                        </label>
                        <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="Enter price"
                        className="w-full border border-gray-400 rounded-md p-3 focus:ring-2 focus:ring-teal-600 outline-none"
                        required
                        />
                    </div>

                    {/* Description */}
                    <div className="relative w-full">
                        <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600">
                        Description
                        </label>
                        <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter description"
                        rows="4"
                        className="w-full border border-gray-400 rounded-md p-3 focus:ring-2 focus:ring-teal-600 outline-none resize-none"
                        required
                        />
                    </div>

                    {/* File Upload */}
                    <div className="pt-2 w-full relative">
                        {image ? (
                        <div className="relative h-40 sm:h-60 w-full flex justify-center items-center border-2 border-dashed border-gray-500 rounded-md overflow-hidden">
                            <img
                            className="object-contain h-full"
                            src={URL.createObjectURL(image)}
                            onChange={handleImageUpload}
                            alt="Preview"
                            />
                            <button
                            type="button"
                            onClick={() => setImage(null)}
                            className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded"
                            >
                            Remove
                            </button>
                        </div>
                        ) : (
                        <div className="relative h-40 sm:h-60 w-full border-2 border-dashed border-gray-500 rounded-md flex flex-col justify-center items-center cursor-pointer hover:bg-gray-50">
                            <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="absolute inset-0 opacity-0 cursor-pointer z-30"
                            required
                            />
                            <img className="w-12 opacity-70" src={fileUpload} alt="Upload icon" />
                            <p className="text-center text-sm pt-2 text-gray-600">
                            Click to upload images
                            </p>
                            <p className="text-center text-xs text-gray-400">SVG, PNG, JPG</p>
                        </div>
                        )}
                    </div>

                    {/* Submit */}
                    {submitting ? (
                        <div className="w-full flex h-14 justify-center pt-4 pb-2">
                        <img className="w-32 object-cover" src={loading} alt="Loading" />
                        </div>
                    ) : (
                        <div className="w-full pt-2">
                        <button
                            className="w-full p-3 rounded-lg text-white font-medium hover:opacity-90"
                            style={{ backgroundColor: "#002f34" }}
                        >
                            Sell Item
                        </button>
                        </div>
                    )}
                    </form>

             </div>
             </ModalBody>
             </Modal>
             </div>
  )
}

export default Sell
