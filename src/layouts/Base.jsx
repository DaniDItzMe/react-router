import { Outlet } from "react-router-dom";
import Header from "../components/Header";
export default function Base() {
  return (
    <>
      <Header></Header>
      <main className="container py-4">
        <Outlet />
      </main>
    </>
  );
}
