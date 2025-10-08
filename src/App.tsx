import { store } from '@/src/redux/store';
import HomeScreen from '@/src/screens/HomeScreen';
import { Provider } from 'react-redux';

export default function App() {
    return (
        <Provider store={store}>
            <HomeScreen />
        </Provider>
    );
}

