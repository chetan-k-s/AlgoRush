import { PaperProvider } from "react-native-paper";
import InitialStatsScreen from "./screens/InitialStats";
import HomeScreen from "./screens/HomeScreen";
import SplashScreen from "./screens/SplashScreen";
//import LoginScreen from '../screens/LoginScreen'


const Home = () => {
    return (
        <PaperProvider>
            <InitialStatsScreen />
            {/* <HomeScreen /> */}
            {/* <SplashScreen /> */}
        </PaperProvider>
    );
}

export default Home;