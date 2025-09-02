import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootReducer } from "../../store";
import Contato from "../../components/Contatos";
import { Contato as ContatoType } from "../../store/reducers/contatos";
import CadastraContato from "../CadastroContato";
import { ListaContainer } from "./styles";

const ListaDeContato: React.FC = () => {
  const contatos = useSelector((state: RootReducer) => state.contatos.contatos);

  const [contatoEditando, setContatoEditando] = useState<ContatoType | null>(null);

  const handleEditar = (contato: ContatoType) => {
    setContatoEditando(contato);
  };

  return (
    <ListaContainer>
      <h1>Todos os contatos</h1>
      {contatoEditando && (
        <CadastraContato contatoEditando={contatoEditando} setContatoEditando={setContatoEditando} />
      )}

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {contatos.map((c: ContatoType) => (
            <Contato key={c.id} {...c} onEditar={handleEditar} />
          ))}
        </tbody>
      </table>
    </ListaContainer>
  );
};

export default ListaDeContato;