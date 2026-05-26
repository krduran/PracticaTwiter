import icons from '../../assets/icons/react.svg'
import { GoHome } from "react-icons/go";
import { CiSearch } from "react-icons/ci";
import { TbAlertSquare } from "react-icons/tb";
import { AiOutlineMail } from "react-icons/ai";
import { VscSave } from "react-icons/vsc";
import { CiBoxList } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { SlOptions } from "react-icons/sl";
import { TwitterFollowCard } from "../ui/TwitterFollowCard";
import mirador from "../../assets/images/mirador.jpg";
import { BsThreeDots } from "react-icons/bs";
import { CiChat1 } from "react-icons/ci";
import { CiVial } from "react-icons/ci";
import { IoRocketOutline } from "react-icons/io5";
import { useState } from 'react';
import { sidebarModel } from '../ui/sidebarModel';



export function Sidebar() {
    const [showModal, setShowModal] = useState(false);
  return (
    <aside className="sidebar">
        <section className="sidebar-content">
        <button className="sidebar-content-tweet-button">
        <img src={icons} alt="Icono de Twitter" />
        </button>
        <span className='sidebar-content-home'>
        <GoHome />   Inicio</span>
        <span><CiSearch />  Explorar </span>
        <span><TbAlertSquare />  Notificaciones</span>
        <span><AiOutlineMail />  Mensajes</span>
        <span><VscSave />  Guardados</span>
        <span><CiBoxList />  Listas</span>
        <span><CiUser />  Seguir</span>
        <span><CiChat1 />  Chat</span>
        <span><CiVial  />  Grook</span>
        <span><IoRocketOutline />  Estudio para cre...</span>
        <span><SlOptions />  Más opciones</span        >
         <button className='sidebar-cotent-post' onClick={() => setShowModal(true)}> 
            Postear</button>

        {showModal && sidebarModel({onClose: () => setShowModal(false)})}

         <TwitterFollowCard
        username="@mariameza"
        name="Maria Meza"
        showFollowButton={false}
         image={mirador}
         customAction={<BsThreeDots />}
         />
        </section>


    </aside>
  )
}