import { TwitterFollowCard } from "../ui/TwitterFollowCard";
import miMujer from '../../assets/images/MiMujer.jpg'
import mirador from '../../assets/images/mirador.jpg'
export function RightSidebar() {
    return (
        <aside>
        <div className="right-sidebar">
        <div className="rigth-sidebar-search">
            <input type="text" placeholder="Buscar en Twitter" />
        </div>
        <section className="rigth-sidebar-content">
            <span className="rigth-sidebar-text">Quién seguir</span>
        <TwitterFollowCard 
        username="@mariameza"
        name="Maria Meza"
        isFollowing={true}
        image={miMujer}
      />

      <TwitterFollowCard
        username="@Kennydf"
        name="Kenny Duran"
        isFollowing={false}
        image={mirador}
      />

      <TwitterFollowCard
        username="@Lokilala"
        name="Loki y lola"
        isFollowing={true}
        image={mirador}
      />
      </section>

        <section className="rigth-sidebar-content">
            <span className="rigth-side-text">Populares</span>
        <TwitterFollowCard 
        username="@mariameza"
        name="Maria Angeles"
        isFollowing={true}
        image={miMujer}
      />

      <TwitterFollowCard
        username="@Kennydf"
        name="Ricardo Duran"
        isFollowing={false}
        image={mirador}
      />

      <TwitterFollowCard
        username="@Lokilala"
        name=" y lola"
        isFollowing={true}
        image={mirador}
      />
      </section>
</div>


      </aside>

    )
}