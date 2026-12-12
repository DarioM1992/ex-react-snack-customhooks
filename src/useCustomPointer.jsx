import { useState ,useEffect} from "react";

export default function useCustomPointer(flame) {
    const [position, setPosition] = useState({x: 0, y: 0});

    useEffect(() => {
        const handelMouseMove = e => {
            setPosition({x: e.clientX, y: e.clientY})
        }
        document.addEventListener("mousemove", handelMouseMove);
        return () => document.removeEventListener("mousemove", handelMouseMove);
    },[]);
    return (
        <div style={
            {position: "fixed",
            top: position.y,
            left: position.x,
            tranform: "translate(-50%,-50%)",
            cursor: "none"
            }}>
            {flame}
        </div>
    )
}