import { useEffect, useState } from 'react'

import { Menu } from "../componentes/Menu"
import { Link, useParams, NavLink } from 'react-router-dom'
import CarritoCabecera from "../componentes/CarritoHeader"

export const Home = () => {

    const { idPagina } = useParams()

    const url = "https://api.jikan.moe/v4/anime?page="

    const [animes, setAnimes] = useState([])

    const [pagina, setPagina] = useState(parseInt(idPagina) || 1)

    const [carrito, setCarrito] = useState({
        cantidad: 0,
        total: 0
    })

    // async function solicitarDatos() {
    //     const solicitud = await fetch(`${url}${pagina}`)
    //     const datos = await solicitud.json()
    //     setAnimes(datos.data)
    // }

    const handleChange = (e) => {
        setPagina((e.target.value))
    }

    useEffect(() => {
        if (idPagina) {
            setPagina(parseInt(idPagina))
        }
    }, [idPagina]);

    useEffect(() => {
        fetch(`${url}${pagina}`).then(
            r => r.json()
        ).then(
            datos => {
                setAnimes(datos.data || [])
            }
        ).catch(
            error => {
                console.error("Error al obtener animes:", error)
                setAnimes([])
            }
        )
    }, [pagina])
    return (
        <>
            <Menu />
            <CarritoCabecera cantidad={0} total={0} />
            <section className="listado">
                {
                    animes.map((anime, index) => {

                        const { mal_id, images, title, score, duration } = anime

                        return <article key={`${mal_id}-${index}`}>
                            <Link to={`/interna/${mal_id}`} key={`${mal_id}-${index}`}>
                                <div className='test'>
                                    <img src={images.webp.image_url} alt={title} />
                                </div>
                                <h3>{title}</h3>
                            </Link>
                            <div>
                                <strong>Puntuación:</strong> <span>{score}</span>
                                <hr />
                                <strong>Duración:</strong> <span>{duration}</span>
                                <hr />
                                <strong>Precio: Gs.</strong><span>{(Math.random(0, 1) * 100000 + 10000).toFixed(2)}</span>
                            </div>
                            <button>Comprar</button>
                        </article>
                    })
                }
            </section >
            <footer>
                {/* <select onChange={handleChange}>
              {[...Array(5)].map((elementos, indice) => <option value={indice + 1}>Pagina {indice + 1}</option>)}
            </select> */}
                {[...Array(10)].map((_, indice) => (
                    <NavLink
                        activeClassName="activo"
                        key={indice}
                        to={`/${indice + 1}`}
                        onClick={handleChange}
                    // style={{
                    //     backgroundColor: (pagina == indice)  ? "crimson" : "black",
                    // }}
                    >
                        {indice + 1}
                    </NavLink>
                ))}
            </footer>
        </>
    )
}