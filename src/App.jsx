import PublicLayout from "./layouts/PublicLayout";
import Home from "./page/Home/Home";

function App() {
  return (
    <PublicLayout
      renderContent={({ onOpenEnroll }) => <Home onOpenEnroll={onOpenEnroll} />}
    />
  );
}

export default App;
