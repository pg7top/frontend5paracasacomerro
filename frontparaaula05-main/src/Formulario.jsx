// import styled from "styled-components";
// import { useState } from "react"

// const ModeloFormulario = styled.form`
//     background: white;
//     box-shadow: 0 0 8px rgba(0, 0, 0, 0.5);
//     border-radius: 8px;
//     display: flex;
//     flex-direction: column;
//     gap: 16px;
//     padding: 32px;
//     width: 420px;
// `
// export default function Formulario() {
//     const [dados, setDados] = useState({
//             nome: "",
//             email: "",
//             senha: "",
//             nascimento: ""

//     })
//     function handleSubmit(evento){
//         const{name, value} = evento.target
//         setDados({...dados, [name]: value})
//     }

//    return (
//         <ModeloFormulario onSubmit={handleSubmit}>
//             <input type="text" name = "nome" placeholder="Nome" value={dados.nome} onSubmit={handleSubmit} required />
//             <input type="email" name = "email" placeholder="Email@maiL.com"  value={dados.email} onSubmit={handleSubmit} required />
//             <input type="password" name = "senha" placeholder="******"  value={dados.senha} onSubmit={handleSubmit} required />
//             <input type="date" name = "nascimento" required  value={dados.nascimento} onSubmit={handleSubmit} />
//             <input type="submit" value="Cadastrar" />
//         </ModeloFormulario>
//     )
// }

import styled from "styled-components";
import { useState } from "react"

const API_URL = import.meta.env.VITE_API_URL

const ModeloFormulario = styled.form`
    background: white;
    box-shadow: 0 0 8px rgba(0, 0, 0, 0.5);
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 32px;
    width: 420px;
`

const estadoInicial={
     nome: "",
     email: "",
     senha: "",
     nascimento: ""
 }


export default function Formulario() {
    const [dados, setDados] = useState(estadoInicial)
   
  
    function handleChange(evento) {
        const { name, value } = evento.target
        setDados({ ...dados, [name]: value })
    }

    async function handleSubmit(evento) {
        evento.preventDefault();

        try {
            await axios.post(API_URL, dados)
            setDados(estadoInicial)
            console.log("Cadastro show") 
        } catch (erro){
            console.error("Erro no cadastro")
        }
        console.log(dados);
    }
    
    
    return (
        <ModeloFormulario onSubmit={handleSubmit}>
            <input  type="text" 
                name="nome" 
                placeholder="Nome" 
                value={dados.nome} 
                onChange={handleChange} 
                required 
            />
            <input 
                type="email" 
                name="email" 
                placeholder="Email@mail.com"  
                value={dados.email} 
                onChange={handleChange} 
                required 
            />
            <input 
                type="password" 
                name="senha" 
                placeholder="******"  
                value={dados.senha} 
                onChange={handleChange} 
                required 
            />
            <input 
                type="date" 
                name="nascimento" 
                value={dados.nascimento} 
                onChange={handleChange} 
                required  
            />
            <input type="submit" value="Cadastrar" />
        </ModeloFormulario>
    )
}
