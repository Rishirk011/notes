import Button from "./Button";

export default function Card({title,description,onRemove,onEdit}){

    return (
        <div className="h-[200px] w-[250px] bg-blue-950 shadow-lg shadow-white p-3 rounded-md overflow-hidden scrollbar-track-blue-950 scrollbar-thumb-pink-300 m-3">
            <h1 className="text-3xl font-sans text-center border-b-1 p-2 uppercase">{title}</h1>
            <div className="font-lg text-pink-400 my-3 text-center">
                {description}
            </div>
            <div className="text-center">
                <Button text={"Open"} style={`bg-green-800`} onClick={onEdit}/>
                <Button text={"Delete"} style={`bg-red-500 m-2`} onClick={onRemove}/>
            </div>
        </div>
    )

}