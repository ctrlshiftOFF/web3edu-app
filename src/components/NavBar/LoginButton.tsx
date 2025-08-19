import { MotionButton } from "../ui/Button";
import { useAuth as useWeb3AuthContext } from "@/hooks/useAuth";

export const LoginButton = () => {
  const { login } = useWeb3AuthContext();
  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.log("LOGIN ERROR: ", error);
    }
  };

  return (
    <MotionButton
      label="Comece Agora!"
      func={handleLogin}
      type="button"
      className="text-white bg-dblue border rounded-xl text-neutral"
    />
  );
};
