import { useState } from "react";
import LoginForm from "./components/LoginForm";
import SignUpForm from "./components/SignupForm";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<"login" | "signup">("login");

  return (
    <div>
      {currentView === "login" ? (
        <LoginForm onSwitchToSignUp={() => setCurrentView("signup")} />
      ) : (
        <SignUpForm onSwitchToLogin={() => setCurrentView("login")} />
      )}
    </div>
  );
};
export default App;
