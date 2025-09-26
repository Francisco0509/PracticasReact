import Card, {CardBody} from "./components/Card";
import List from "./components/List";


function App() {
  const list = ['Goku', 'Tanjiro', 'Eren']
  return (
    <>
      <Card>
        <CardBody title="Hola react" text="Este es el texto"/> {/*Esto es un children*/}
        <List data={list}/>
      </Card>
    </>
  )
}

export default App
