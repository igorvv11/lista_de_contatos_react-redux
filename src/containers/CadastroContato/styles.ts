import styled from 'styled-components';

export const FormContainer = styled.form`
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    margin: 40px auto;
    max-width: 350px;
    margin: 0 auto;
    padding: 24px;
    
    label {
    font-size: 14px;
    color: #f5f5f5;
    margin-bottom: 4px;
    }
    input {
    padding: 10px 12px;
    font-size: 14px;
    border-radius: 8px;
    border: 1px solid #555;
    background-color: #2b2b2b;
    color: #f5f5f5;

    &:focus {
        outline: none;
        border-color: #4caf50;
        box-shadow: 0 0 4px #4caf50;
    }

    &::placeholder {
        color: #aaa;      
        }
    }
        }
`;
