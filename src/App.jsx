import Layout from "./components/Layout";
import Hero from "./components/Hero";
import CoffeeForm from "./components/CoffeeForm";
import Stats from "./components/Stats";
import History from "./components/History";
import { useAuth } from "./context/AuthContext";

function App() {

  const { globalUser, globalData, isLoading } = useAuth();

  const isAuthenticated = globalUser;
  const isData = globalData && !!Object.keys(globalData || {}).length;

  const authenticatedContent = (
    <>
      <Stats />
      <History />
    </>
  );

  return (
    <>
      <Layout>
        <Hero />
        <CoffeeForm isAuthenticated={isAuthenticated} />
        {(isAuthenticated && isLoading) && (<h2 className="text-gradient button-center">Loading data...</h2>)}
        {(isAuthenticated && isData) && authenticatedContent}
      </Layout>
    </>
  )
}

export default App
