import { Item } from './Item'


export const Listado = ({ ListadoPersonas }) => {
    return (
        <ul>
            {ListadoPersonas.map(function (p, indice) {
                return <Item key={indice} nombre={p.nombre} edad={p.edad} />
            })}
        </ul>
    )
}