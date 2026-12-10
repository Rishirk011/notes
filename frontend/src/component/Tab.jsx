import { useState } from "react";
import Button from "./Button";
export default function Tabs({setIsOpen,isOpen,onAdd}){

    const[title,setTitle] = useState("");
    const[description,setDescription] = useState("");
    const[body,setBody] = useState("");

    function handleSubmit(e){
       
        e.preventDefault();

        if(!title || !description || !body){
            alert("No details provided");
            return;
        }
       
        onAdd(title,description,body);
       
        setTitle("");
        setDescription("");
        setBody("");
        setIsOpen(!isOpen);
    
    }

    function closeTab(){
        setIsOpen(!isOpen);
    }
    return (

        <div className="fixed inset-0 flex justify-center items-center bg-white/10">

            <div className="max-w-60 sm:max-w-72.5 md:max-w-80 max-h-88 sm:max-h-90 md:h-90  border shadow-sm shadow-inset shadow-white/80 rounded-md text-center p-3">
            
                <h1 className="font-mono text-2xl">Notes Uh</h1>
            
                <form className="py-4" onSubmit={handleSubmit}>
                    <input type="text" className="border-2 border-x-white border-y-pink-400 mb-3 focus:outline-none px-2 font-bold text-gray-300 placeholder:text-white" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} maxLength={30}/>
                    <input type="text" className="border-2 border-x-white border-y-pink-400 mb-3 focus:outline-none px-2 font-bold text-gray-300 placeholder:text-white" placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)}/>
                    <textarea name="" id="" className="border border-x-white border-y-pink-400 my-2 px-2 focus:outline-none resize-none text-gray-300 placeholder:text-white" placeholder="Body" rows={'5'} value={body} onChange={(e)=>setBody(e.target.value)}></textarea>
                </form>

                <div>
                    <Button text={"Add"} style={"bg-green-500 mx-1"} type="submit" onClick={handleSubmit}/>
                    <Button text={"close"} onClick={closeTab} style={"mx-1 bg-blue-700"}/>
                </div>
            </div>

        </div>

    )

}