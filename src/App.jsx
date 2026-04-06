
import Ex01_CartaoUsuario from "./components/Ex01_CartaoUsuario"
import Ex02_ContadorTravado from "./components/Ex02_ContadorTravado"
import Ex03_ListaInvisivel from "./components/Ex03_ListaInvisivel"
import Ex04_PainelAlunos from "./components/Ex04_PainelAlunos"
import Ex05_ListagemAntiga from "./components/Ex05_ListagemAntiga"
import Ex06_AlertaPerigoso from "./components/Ex06_AlertaPerigoso"
import Ex07_BuscaSegura from "./components/Ex07_BuscaSegura"
import Ex08_Mural from "./components/Ex08_Mural"
import Ex09_PuxadorInfinito from "./components/Ex09_PuxadorInfinito"
import Ex10_CaixaVermelha from "./components/Ex10_CaixaVermelha"
import Ex11_FormObject from "./components/Ex11_FormObject"
import Ex12_Catalogo from "./components/Ex12_Catalogo"
import Ex13_PainelVip from "./components/Ex13_PainelVip"
import Ex14_DepositoDuplo from "./components/Ex14_DepositoDuplo"
import Ex15_BuscaAtenta from "./components/Ex15_BuscaAtenta"

function App() {

  return (
    <>
        <Ex01_CartaoUsuario nomePerfil="João Silva" idade={30} />
        <Ex02_ContadorTravado />
        <Ex03_ListaInvisivel /> 
        <Ex04_PainelAlunos /> 
        <Ex05_ListagemAntiga />
        <Ex06_AlertaPerigoso />
        <Ex07_BuscaSegura />
        <Ex08_Mural />
        <Ex09_PuxadorInfinito />
        <Ex10_CaixaVermelha />
        <Ex11_FormObject />
        <Ex12_Catalogo />
        <Ex13_PainelVip />
        <Ex14_DepositoDuplo />
        <Ex15_BuscaAtenta />

    </>
  )
}

export default App