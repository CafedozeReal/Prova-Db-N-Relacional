import React from 'react'
import { useState } from 'react'
import './Lista.css'

const Lista = () => {
    const [Tarefas, setTarefas] = useState(
        [
            {id: 1, nome: "Estudar ", status: "concluido"},
            {id: 2, nome: "Projetos ", status: "pendente"},
            {id: 3, nome: "Descanço ", status: "concluido"},
        ]
    )

    const adicionar = () => 
    {
        setTarefas((prev) => [
            ...prev,
            { id: prev.length + 1, nome: "Nova tarefa", status: "pendente" }
          ])
    }

  return (
    <>
        <table>
            <td>
                <th>Nome</th>
                {Tarefas.map((item) => (<tr>{item.nome}</tr>))}
            </td>
            <td>
                <th>Status</th>
                {Tarefas.map((item) => (<tr>{item.status}</tr>))}
            </td>
            <td>
                <th>Concluído?</th>
                {Tarefas.map(() => 
                (
                <div className='lista_elem'>
                    <input type="checkbox"/>
                    <p>Concluído?</p>
                </div>
                ))}
            </td>
        </table>

        <form action="">
            <input type="text" placeholder='Nome'/>
            <input type="text" placeholder='Status'/>
            <button type="button" onClick={adicionar}>Adicionar</button>
        </form>
    </>
  )
}

export default Lista