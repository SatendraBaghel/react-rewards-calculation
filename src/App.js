import Rewards from "./components/Rewards";
import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {
  return (
    <ErrorBoundary>
      <Rewards />
    </ErrorBoundary>
  );
};

export default App;
