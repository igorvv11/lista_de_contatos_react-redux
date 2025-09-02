import styled from 'styled-components';

export const ListaContainer = styled.div`
  width: 90%;
  max-width: 800px;
  margin: 40px auto;
  padding: 24px;
  background-color: #1e1e1e;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  color: #f5f5f5;

  h1 {
    text-align: center;
    margin-bottom: 24px;
    font-size: 24px;
  }

  table {
    width: 100%;
    border-collapse: collapse;

    th, td {
      padding: 12px 16px;
      text-align: left;
      border-bottom: 1px solid #333;
    }

    th {
      background-color: #2b2b2b;
      border-radius: 4px 4px 0 0;
    }

    tbody tr {
      &:hover {
        background-color: #2a2a2a;
      }
    }

    td {
      background-color: #1f1f1f;
      border-radius: 4px;
    }
  }
`;
