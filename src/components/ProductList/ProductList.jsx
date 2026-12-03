import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

export default function ProductList({ games, buyHandlerFn, addHandlerFn, deleteHandlerFn }){
    return(
        <main>
            <h3>Žaidimų katalogas</h3>

            <div className='info'>
                <h5>Prekių kataloge: {games.length}</h5>
                <h5>Turimu prekių: {games.filter(game => game.quantity != 0).length}</h5>
            </div>
            
            {games.length != 0 ? <div className='games'>
                {games.map(game => (
                    <ProductCard key={game.id} gameInfo={game} buyHandlerFn={buyHandlerFn} addHandlerFn={addHandlerFn} deleteHandlerFn={deleteHandlerFn}/>
                ))}
            </div> : <p>Katalogas tuščias</p>}
        </main>
    )
}