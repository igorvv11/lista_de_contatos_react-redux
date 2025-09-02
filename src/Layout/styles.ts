import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    min-height: 100vh;
    background-color: #121212;
    color: #f5f5f5;
`;

export const SideBar = styled.div`
    width: 320px;
    padding: 24px;
    background-color: #1e1e1e;
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.3);
`;

export const Main = styled.div`
    flex: 1;
    padding: 24px;
    overflow-x: auto;
    `;