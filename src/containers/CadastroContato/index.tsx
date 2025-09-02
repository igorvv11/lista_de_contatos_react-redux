import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { adicionarContato, editarContato, Contato } from "../../store/reducers/contatos";
import { AppDispatch } from "../../store";
import { FormContainer } from "./styles";
import { Botao } from "../../styles/estiloGlobal";

interface Props {
  contatoEditando?: Contato | null;
  setContatoEditando?: (contato: Contato | null) => void;
}



const CadastraContato: React.FC<Props> = ({ contatoEditando, setContatoEditando }) => {
  const dispatch = useDispatch<AppDispatch>();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    if (contatoEditando) {
      setNome(contatoEditando.nome);
      setEmail(contatoEditando.email);
      setTelefone(contatoEditando.telefone);
    }
  }, [contatoEditando]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !email || !telefone) return;

    if (contatoEditando) {
      dispatch(editarContato({ id: contatoEditando.id, nome, email, telefone }));
      setContatoEditando && setContatoEditando(null);
    } else {
    const novoContato: Contato = {
      id: Date.now().toString(), 
      nome,
      email,
      telefone,
    };
    dispatch(adicionarContato(novoContato));
  }

    setNome("");
    setEmail("");
    setTelefone("");
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <h2>Cadastrar Contato</h2>
      <input type="text" placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="tel" placeholder="Telefone" value={telefone} onChange={e => setTelefone(e.target.value)} />
      <Botao type="submit">{contatoEditando ? "Salvar" : "Cadastrar"}</Botao>
    </FormContainer>
  );
};

export default CadastraContato;