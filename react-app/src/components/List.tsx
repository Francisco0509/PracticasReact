import { useState } from "react";

//En lugar de interface, tambien se puede usar type
type Props = {
    data: string[];
}
export default function List({data}: Props){
    const [index, setIndex] = useState(-1);        
    const handleClick = (i: number) => {
        setIndex(i);
    }
    return (
        <>
            <ul className="list-group">
                {data.map((elemento, i) => (<li onClick={() => handleClick(i)} className={`list-group-item ${index == i ? "active" : ""}`} key={elemento}>{elemento}</li>))}
                
            </ul>
        </>
    )
}