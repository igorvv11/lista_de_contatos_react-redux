import { EstiloGlobal } from './styles/estiloGlobal';
import Layout from './Layout';
import { Provider } from 'react-redux';
import { store } from './store';


function App() {

  return (
  <Provider store={store}>
    < EstiloGlobal />
    <Layout />
  </Provider>
  )
}

export default App;
