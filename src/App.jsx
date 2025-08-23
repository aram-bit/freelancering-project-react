import React from "react";
import { Route, Routes } from "react-router-dom";
import Auth from "./features/pages/Auth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CompleteProfile from "./features/pages/CompleteProfile";
import NotFound from "./features/pages/NotFound";
import { Toaster } from "react-hot-toast";
import AppLayOut from "./ui/AppLayOut";
import Owner from "./features/pages/Owner";
import Home from "./features/pages/Home";
const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/complete-profile" element={<CompleteProfile />} />
        <Route path="/*" element={<NotFound />} />
        <Route path="/" element={<Home />} />
        <Route element={<AppLayOut />}>
          <Route path="/owner" element={<Owner />} />
        </Route>
      </Routes>
    </QueryClientProvider>
  );
}

export default App;
