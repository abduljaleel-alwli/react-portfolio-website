/* eslint-disable jsx-a11y/anchor-is-valid */
import { useRef } from 'react';
import MyAvatar from '../../assets/images/my-avatar.png'
import './Sidebar.css';

const Sidebar = () => {
    const Button = useRef(null);
    const Sidebar = useRef(null);
    const ShowProfile = () => {
      Sidebar.current.classList.toggle('active')
      console.log(Button.current.onClick);
    }
  return (
    <>
      {/* #SIDEBAR */}
      <aside ref={Sidebar} class="sidebar" data-sidebar>
        <div class="sidebar-info">
          <figure class="avatar-box">
            <img
              src={MyAvatar}
              alt="Abduljaleel Alwli"
              width="80"
            />
          </figure>
          <div class="info-content">
            <h1 class="name" title="Abduljaleel Alwli">
              Abduljaleel Alwli
            </h1>
            <p class="title">Web developer</p>
          </div>
          <button onClick={ShowProfile} ref={Button} class="info_more-btn" data-sidebar-btn>
            <span>Show Contacts</span>
            <ion-icon name="chevron-down"></ion-icon>
          </button>
        </div>
        <div class="sidebar-info_more">
          <div class="separator"></div>
          <ul class="contacts-list">
            <li class="contact-item">
              <div class="icon-box">
                <ion-icon name="mail-outline"></ion-icon>
              </div>
              <div class="contact-info">
                <p class="contact-title">Email</p>
                <a href="mailto:abduljaleel.alwli@gmail.com" class="contact-link">
                  abduljaleel.alwli@gmail.com
                </a>
              </div>
            </li>
            <li class="contact-item">
              <div class="icon-box">
                <ion-icon name="phone-portrait-outline"></ion-icon>
              </div>
              <div class="contact-info">
                <p class="contact-title">Phone</p>
                <a href="tel:+12133522795" class="contact-link">
                  +967737140316
                </a>
              </div>
            </li>
            <li class="contact-item">
              <div class="icon-box">
                <ion-icon name="calendar-outline"></ion-icon>
              </div>
              <div class="contact-info">
                <p class="contact-title">Birthday</p>
                <time datetime="1982-06-23">September 11, 2005</time>
              </div>
            </li>
            <li class="contact-item">
              <div class="icon-box">
                <ion-icon name="location-outline"></ion-icon>
              </div>
              <div class="contact-info">
                <p class="contact-title">Location</p>
                <address>Yemen, Sana`a, Shmlan</address>
              </div>
            </li>
          </ul>
          <div class="separator"></div>
          <ul class="social-list">
            <li class="social-item">
              <a href={"https://www.facebook.com/profile.php?id=100090746195471"} class="social-link">
                <ion-icon name="logo-facebook"></ion-icon>
              </a>
            </li>
            <li class="social-item">
              <a href={"https://twitter.com/otaku_a3"} class="social-link">
                <ion-icon name="logo-twitter"></ion-icon>
              </a>
            </li>
            <li class="social-item">
              <a href={"https://instagram.com/otaku__a3/"} class="social-link">
                <ion-icon name="logo-instagram"></ion-icon>
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
