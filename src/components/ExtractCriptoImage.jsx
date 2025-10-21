import axios from 'axios'

const ExtractCriptoImage = ({setCripto})=>{


    const getData =()=>{
        const URL='https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd'

        axios(URL).then(
            response =>{
                const data = response.data
                const randomIndex = Math.floor(Math.random() * data.length)
                const randomCripto = data[randomIndex]
                console.log("Cripto seleccionada:", randomCripto)
                setCripto(randomCripto)
            }
        ).catch(
            (e)=>{
                console.log(e)
            }

        ).finally(
            ()=> console.log("Terminado")

        )

    }
    return(
    <div>
        <button onClick={getData}>Fetch New Random Image</button>
    </div>
    )
}
export default ExtractCriptoImage