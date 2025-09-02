import React from "react";
import { Contato as ContatoType, removerContato } from "../../store/reducers/contatos";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { BotaoCancelar, BotaoEditar } from "../../styles/estiloGlobal";

interface Props extends ContatoType {
  onEditar: (contato: ContatoType) => void;
}

const Contato: React.FC<Props> = ({ id, nome, email, telefone, onEditar }) => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <tr>
      <td>{nome}</td>
      <td>{email}</td>
      <td>{telefone}</td>
      <td>
        <BotaoEditar onClick={() => onEditar({ id, nome, email, telefone })}>Editar</BotaoEditar>
        <BotaoCancelar onClick={() => dispatch(removerContato(id))}>Remover</BotaoCancelar>
      </td>
    </tr>
  );
};

export default Contato;
