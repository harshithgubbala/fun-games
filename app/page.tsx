import Link from "next/link"
import Image from "next/image"
const page = () => {
  const games = [
    {name: "TIC TAC TOE", href: "/tictactoe", imgUrl: "/tictactoe.png"},
    {name: "Stone Paper Scissors", href: "/SPS", imgUrl: "/STS.jpg"},
    {name: "Guess The No", href: "/GTN", imgUrl: "/GTN.png"}
  ]
  return (
    <div className =" bg-black min-h-screen">
      <h1 className="text-center text-5xl p-10 sm:p-10 md:p-10 lg:p-10 text-white">FUN GAMES</h1>
      <div className = "p-10 flex justify-around flex-wrap">
      {
        games.map((game) => {
          return (
            <Link href={game.href} key={game.name} className = "flex flex-col gap-3 border-2 p-4 bg-blue" >
              <Image className="h-80 w-80" src = {game.imgUrl} height= {1000} width = {320} alt = {game.name }/>
              <div className="text-xl text-center text-white" ><span className ="[ text-white-800 text-shadow: 2px_2px_4px_rgba(1,1,0,0.3)]">{game.name}</span></div>
            </Link>
          )
        })
      }
      </div>
    </div>
  )
}
export default page
