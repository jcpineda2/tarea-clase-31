import { Link } from "react-router-dom"
import { Interna } from "../paginas/Interna"
import { useState } from "react"


export default function Producto({mal_id, index, title, score, duration, precio, imagen}) {
    
    const [enCarrito, setEnCarrito] = useState(false)

    const handleClick = (e) => {
        setEnCarrito((valorPrevio) => !valorPrevio)
    }
    return (
        <article key={`${mal_id}-${index}`}>
            <Link to={`/interna/${mal_id}`} key={`${mal_id}-${index}`}>
                <div className='test'>
                    <img src={imagen} alt={title} />
                </div>
                <h3>{title}</h3>
            </Link>
            <div>
                <strong>Puntuación:</strong> <span>{score}</span>
                <hr />
                <strong>Duración:</strong> <span>{duration}</span>
                <hr />
                <strong>Precio: Gs.</strong><span>{precio}</span>
            </div>
            <button disabled={enCarrito} onClick={handleClick}>Comprar</button>
        </article>
    )
}