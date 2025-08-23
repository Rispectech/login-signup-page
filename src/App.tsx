import { useState } from "react";
import LoginForm from "./components/LoginForm";
import SignUpForm from "./components/SignupForm";
import Snackbar from "./components/Snackbar";
import { SnackbarType } from "./types/global";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<"login" | "signup">("login");
  const [snackbar, setSnackbar] = useState({
    isVisible: false,
    message: "",
    type: "info" as SnackbarType,
  });

  const showSnackbar = (message: string, type: SnackbarType = "info") => {
    setSnackbar({ isVisible: true, message, type });
  };

  const hideSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, isVisible: false }));
  };

  return (
    <div>
      {currentView === "login" ? (
        <LoginForm
          onSwitchToSignUp={() => setCurrentView("signup")}
          showSnackbar={showSnackbar}
        />
      ) : (
        <SignUpForm
          onSwitchToLogin={() => setCurrentView("login")}
          showSnackbar={showSnackbar}
        />
      )}

      <Snackbar
        message={snackbar.message}
        type={snackbar.type}
        isVisible={snackbar.isVisible}
        onClose={hideSnackbar}
      />
    </div>
  );
};
export default App;
