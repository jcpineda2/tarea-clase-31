import './App.css'
import { Switch, Route as Ruta, BrowserRouter as Enrutador } from 'react-router-dom'
import { Interna } from './paginas/Interna'
import { Home } from './paginas/Home'

export const App = () => {

  return <>
    <Enrutador>
      <Switch>
        <Ruta exact path={["/", ["/:idPagina"]]}>
          <Home nroPagina={1}/>
        </Ruta>
        <Ruta exact path="/interna/:id" component={Interna} />
      </Switch>
    </Enrutador >
  </>
}

