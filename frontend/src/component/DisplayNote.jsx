import { useState } from "react"
import Button from "./Button"
import Loading from "./Loading";
export default function DisplayNote({title,description,body,onClose,handleChange,id}){

    const[t,setT] = useState(title);
    const[d,setD] = useState(description);
    const[b,setB] = useState(body);
    const[isEditing,setIsEditing] = useState(false);

    function handleSubmit(e){
        e.preventDefault();
        handleChange(id,{title:t,description:d,body:b});
    }

    return (
        <div className="fixed inset-0 flex justify-center items-center bg-black">
        
            <div className="max-w-60 sm:max-w-72.5 md:max-w-80 max-h-88 sm:max-h-90 md:h-90  border shadow-sm shadow-inset shadow-white/80 rounded-md text-center p-3">
                    
                <h1 className="font-mono text-2xl">Notes Uh</h1>
                    
                    <form className="py-4">
                        <input type="text" className="border-2 border-x-white border-y-pink-400 mb-3 focus:outline-none px-2 font-bold text-gray-300 placeholder:text-white" placeholder="Title" value={t} readOnly={!isEditing} onFocus={()=>setIsEditing(true)} onChange={(e)=>setT(e.target.value)}/>
                        <input type="text" className="border-2 border-x-white border-y-pink-400 mb-3 focus:outline-none px-2 font-bold text-gray-300 placeholder:text-white" placeholder="Description" value={b} readOnly={!isEditing} onFocus={()=>setIsEditing(true)} onChange={(e)=>setB(e.target.value)}/>
                        <textarea className="border border-x-white border-y-pink-400 my-2 px-2 focus:outline-none resize-none text-gray-300 placeholder:text-white" placeholder="Body" rows={'5'} value={d} readOnly={!isEditing} onFocus={()=>setIsEditing(true)} onChange={(e)=>setD(e.target.value)}></textarea>
                    </form>
        
                    <div>
                    {isEditing?
                        <> 
                            <Button text={"change"} onClick={handleSubmit} style={"mx-1 bg-blue-700"}/>
                            <Button text={"cancel"} onClick={onClose} style={"mx-1 bg-red-600"}/>
                        </>:
                        <Button text={"close"} onClick={onClose} style={"mx-1 bg-red-600"}/>}
                    </div>
            
            </div>
        
        </div>
    )

}