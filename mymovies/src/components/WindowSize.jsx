import { useState, useEffect } from 'react'

function getSize() {
    return {
        width: window.innerWidth,
        height: window.innerHeight
    }
}

export default function WindowSize() {

    const [size, setSize] = useState(getSize);

    useEffect(() => {

        function handleResize() {
            setSize(getSize());
        }

        window.addEventListener("resize", handleResize);
        console.log("+ EventListener");

        return () => {
            window.removeEventListener("resize", handleResize);
            console.log("- EventListener");
        };

    }, []);


    return (
        <p>{size.width} / {size.height}</p>
    )
}
