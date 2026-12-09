import Button from "./Button"
export default function DisplayNote({title,description,body,onClose}){

    return (
        <div className="w-full h-screen flex justify-center items-center bg-white/10">
        
            <div className="max-w-60 sm:max-w-72.5 md:max-w-80 max-h-88 sm:max-h-90 md:h-90  border shadow-sm shadow-inset shadow-white/80 rounded-md text-center p-3">
                    
                <h1 className="font-mono text-2xl">Notes Uh</h1>
                    
                    <form className="py-4">
                        <input type="text" className="border-2 border-x-white border-y-pink-400 mb-3 focus:outline-none px-2 font-bold text-gray-300 placeholder:text-white" placeholder="Title" value={title} readOnly/>
                        <input type="text" className="border-2 border-x-white border-y-pink-400 mb-3 focus:outline-none px-2 font-bold text-gray-300 placeholder:text-white" placeholder="Description" value={description} readOnly/>
                        <textarea name="" id="" className="border border-x-white border-y-pink-400 my-2 px-2 focus:outline-none resize-none text-gray-300 placeholder:text-white" placeholder="Body" rows={'5'} value={body} readOnly></textarea>
                    </form>
        
                    <div>
                        <Button text={"close"} onClick={onClose} style={"mx-1 bg-blue-700"}/>
                    </div>
            
            </div>
        
        </div>
    )

}