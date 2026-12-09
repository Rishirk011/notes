export default function Button({style,text,onClick,type}){

    return <>
        <button className={`${style} font-bold p-2 rounded shadow-md shadow-white/40 transition-shadow duration-500 hover:shadow-none`} 
        onClick={onClick} type={type}>
            {text}
        </button>
    </>

}