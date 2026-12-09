import { useEffect, useState } from "react";
import Loading from "./component/Loading";
import Tabs from "./component/Tab";
import Button from "./component/Button";
import Card from "./component/Card";
import DisplayNote from "./component/DisplayNote";

export default function App(){

    const[isLoading,setIsLoading] = useState(false);
    const[isOpen,setIsOpen] = useState(false);
    const[notes,setNotes] = useState([
        {id:Date.now(),title:"rishi",description:"nothinng just a test naadu veedu kaadu ellam", body:"this is a test for testing"}
    ]);

    const[isId,setIsId] = useState(-1);

    function addNotes(title,body,description){
        setNotes((prev)=>[...prev,{id:Date.now(),title,body,description}]);
    }
    function deleteNotes(id){
        setNotes((prev)=>prev.filter((note)=>note.id !== id));
    }

    useEffect(()=>{ 
        
        const timeout = setTimeout(()=>{
        
            setIsLoading(!isLoading);
        
        },3000);

        return () => clearTimeout(timeout);

    },[]);

    return (
        <div className="relative h-screen">
            {
                !isLoading ? <Loading/>:
                <div>
                    {isOpen ? <Tabs setIsOpen={setIsOpen} isOpen={isOpen} onAdd={addNotes} />:
                    <> 
                        
                        {
                            notes && notes.map((note)=>
                                (
                                    note.id !== isId ?<Card title={note.title} description={note.description} key={note.id} onRemove={()=>deleteNotes(note.id)} onEdit={()=>setIsId(note.id)}/>
                                    : <DisplayNote onEdit={()=>setIsId(note.id)} 
                                    title={note.title} description={note.description} body={note.body} key={note.id} onClose={()=>setIsId(-1)}/>            
                                )
                            )
                        }
                            
                        
                        <Button style={`absolute bottom-12 right-12 md:right-20 ms:bottom-20 bg-red-600 p-2 rounded shadow-white`} onClick={()=>setIsOpen(!isOpen)} text={"Add"}/>

                    </>        
                    }
                    
                </div>
            } 
           
        </div>
    )

}