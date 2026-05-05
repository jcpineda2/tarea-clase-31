import { useEffect, useState } from 'react'

import { Menu } from "../componentes/Menu"
import { Link, useParams, NavLink } from 'react-router-dom'
import CarritoCabecera from "../componentes/CarritoHeader"
import imagen from "./../assets/default-fallback-image.png"
import Producto from '../componentes/Producto'

export const Home = () => {

    const { idPagina } = useParams()

    const url = "https://api.jikan.moe/v4/anime?page="

    const [animes, setAnimes] = useState([])

    const [pagina, setPagina] = useState(parseInt(idPagina) || 1)

    const [cargando, setCargando] = useState(true)


    const handleChange = (e) => {
        setPagina((e.target.value))
    }

    useEffect(() => {
        if (idPagina) {
            setPagina(parseInt(idPagina))
        }
    }, [idPagina]);

    useEffect(() => {

        setCargando(true)
        fetch(`${url}${pagina}`).then(
            r => r.json()
        ).then(
            datos => {
                setAnimes(datos.data || [])
                setCargando(false)
            }
        ).catch(
            error => {
                console.error("Error al obtener animes:", error)
                setAnimes([])
            }
        )
    }, [pagina])
    return (
        cargando ? (
            <>
                <Menu />
                <CarritoCabecera cantidad={0} total={0} />
                <section className="listado">
                    {
                        [...Array(10)].map((anime, index) => {

                            return <Producto
                            key={`${index}`} 
                            mal_id ={""} 
                            imagen={imagen}
                            title={"..."}
                            score={0}
                            duration={0}
                            precio={0}/>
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
                        >
                            {indice + 1}
                        </NavLink>
                    ))}
                </footer>
            </>
        ) : (<>
            <Menu />
            <CarritoCabecera cantidad={0} total={0} />
            <section className="listado">
                {
                    animes && Array.isArray(animes) && animes.map((anime, index) => {
                        const { mal_id, images, title, score, duration } = anime

                        return <Producto
                            key={`${mal_id}-${index}`}
                            mal_id={mal_id}
                            imagen={images.webp.image_url}
                            title={title}
                            score={score}
                            duration={duration}
                            precio={(Math.random(0, 1) * 100000 + 10000).toFixed(0)} />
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
                    >
                        {indice + 1}
                    </NavLink>
                ))}
            </footer>
        </>)
    )
}