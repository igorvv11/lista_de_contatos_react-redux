import { createGlobalStyle } from "styled-components";
import styled from "styled-components";



export const EstiloGlobal = createGlobalStyle`
    * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
    
body{
        font-family: 'Roboto', sans-serif;
        background-color: #ccc;
        }
`;

export const Container = styled.div`
    max-width: 1024px;
    margin: 0 auto;
`

export const Botao = styled.button`
    margin-top: 12px;
    padding: 12px;
    font-size: 16px;
    font-weight: bold;
    color: #fff;
    background-color: #4caf50;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
    background-color: #43a047;
    `
export const BotaoEditar = styled.button`
    margin-top: 8px;
    padding: 6px 10px; /* tamanho igual ao negativo */
    font-size: 14px;
    font-weight: bold;
    color: #fff;
    background-color: #4caf50; /* verde principal */
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    margin-right: 16px;

    &:hover {
        background-color: #43a047; /* verde hover */
    }
    `
export const BotaoCancelar = styled.button`
    margin-top: 8px;
    padding: 6px 10px; /* menor que antes */
    font-size: 14px;
    font-weight: bold;
    color: #fff;
    background-color: #f44336; /* vermelho principal */
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #d32f2f; /* vermelho mais escuro */
    }
`;
