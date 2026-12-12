import { useEffect, useState } from "react";

export default function useKeyPress(enterButton) {

    const [isEnterPressed, setIsEnterPressed] = useState(false);

    useEffect(() => {
        const handleKeydown = e => {
            setIsEnterPressed(e.key === enterButton);
        }
        const handleKeyUp = e => {
            if(e.key === enterButton) setIsEnterPressed(false);
        }
        window.addEventListener("keydown", handleKeydown);
        window.addEventListener("keyup", handleKeyUp);
        return () => {
            window.removeEventListener("keydown", handleKeydown);
            window.removeEventListener("keyup", handleKeyUp);
        }
    },[]);



    return (isEnterPressed)

}