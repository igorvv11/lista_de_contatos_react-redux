import React from 'react';
import { Container, SideBar, Main } from './styles';
import CadastraContato from '../containers/CadastroContato'
import ListaDeContato from '../containers/ListaContato';

const Layout = () => {
    return (
    <Container>
        <SideBar>
        <CadastraContato />
        </SideBar>
        <Main>
        <ListaDeContato />
        </Main>
    </Container>
    );
};

export default Layout;
