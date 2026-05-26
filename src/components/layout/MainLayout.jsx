import { Sidebar } from "./Sidebar";
import { RightSidebar } from "./RightSidebar";
import mirador from "../../assets/images/mirador.jpg";
import { TwitterFollowCard } from "../ui/TwitterFollowCard";
export function MainLayout({ children }) {
  return (
    <div className="main-layout">
      <Sidebar />
      <main className="main-layout__content">
        <div className="main-layout-tabs">
          <span className="main-layout-active"> Para ti</span>
          <span>Siguiendo</span>
        </div>
        <div className="main-layout-post-box">
          <textarea placeholder="¿Qué está pasando?"></textarea>
          <button className="main-layout-post-box-post">Twittear</button>
        </div>

        <div className="main-layout-feed">
          <TwitterFollowCard
            username="@mariameza"
            name="Maria Meza"
            showFollowButton={false}
            image={mirador}
          />
          <img src={mirador} alt="Imagen de inicio" />
        </div>
      </main>
      <RightSidebar />
    </div>
  );
}
