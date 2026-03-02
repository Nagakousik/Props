import Header from "./components/header";                    //In file we import we give the data

export default function App(){
  return(
    <>
    <Header name="Kousik" place="Nellore" course="CSE"/>
    <Header kid1="Raj" age={18}
            kid2 ="Jash" age1={19}
            name="Jaswitha" place="Nellore" course="AIDS"/>
    </>
  )
}