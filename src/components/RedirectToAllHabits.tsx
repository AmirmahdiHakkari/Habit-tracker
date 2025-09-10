import { useEffect } from "react";
import { useNavigate } from "react-router";

const RedirectToAllHabits = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/all-habits", { replace: true });
  }, [navigate]);

  return null;
};

export default RedirectToAllHabits;
