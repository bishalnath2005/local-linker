import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Navigate } from "react-router-dom";

const Login = () => {
  const { user, signInWithGoogle } = useAuth();

  if (user) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full space-y-6 animate-fade-in">
        <h1 className="text-3xl font-bold text-center text-gray-900">Welcome to LocalHelp</h1>
        <p className="text-center text-gray-600">
          Join your local community to help each other with deliveries
        </p>
        <Button
          onClick={signInWithGoogle}
          className="w-full bg-primary hover:bg-primary/90"
        >
          Sign in with Google
        </Button>
      </div>
    </div>
  );
};

export default Login;