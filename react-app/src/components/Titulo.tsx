export default function Titulo(){
    const nombre = "Frank"
    return (
        <>
            {nombre ? <h1>Hola {nombre}</h1> : <h1>Hola mundo</h1>}                    
        </>
    )
}