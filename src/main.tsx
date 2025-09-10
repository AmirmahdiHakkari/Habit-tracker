import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import AllHabits from "./pages/AllHabits";
import PageLayout from "./layouts/PageLayout";
import { ContextProvider } from "./context/ContextProvider";
import AddNewHabit from "./pages/AddNewHabit";
import EditHabit from "./pages/EditHabit";
import RedirectToAllHabits from "./components/RedirectToAllHabits";
import "./index.css";
import Overview from "./pages/Overview";

createRoot(document.getElementById("root")!).render(
  <ContextProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RedirectToAllHabits />} />
        <Route element={<PageLayout />}>
          <Route path="/All-habits" element={<AllHabits />} />
          <Route path="/Add-new-habit" element={<AddNewHabit />} />
          <Route path="/Edit-habit/:id" element={<EditHabit />} />
          <Route path="/Overview" element={<Overview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </ContextProvider>
);
