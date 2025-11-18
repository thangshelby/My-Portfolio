import React, { useState, useEffect } from "react";
import { House, User, Book, Briefcase, MessageCircle } from "lucide-react";

const navItems = [
  { id: "hero", icon: House },
  { id: "about", icon: User },
  { id: "experience", icon: Book },
  { id: "works", icon: Briefcase },
  { id: "contact", icon: MessageCircle },
];

const StickyNavbar = () => {
  const [active, setActive] = useState("hero");

  // Tự động cập nhật active icon khi scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5, // Section phải hiển thị ít nhất 50% để được coi là active
        rootMargin: "-100px 0px -100px 0px", // Điều chỉnh vùng detect
      }
    );

    // Observe tất cả các sections
    navItems.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    // Cleanup khi component unmount
    return () => {
      navItems.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const handleChangeNav = (target) => {
    const currentNavId = navItems.findIndex((item) => item.id === active);
    const targetId = navItems.findIndex((item) => item.id === target);
    let count = 0;
    if (currentNavId > targetId) {
      for (let i = currentNavId; i >= targetId; i--) {
        count++;
        const item = navItems[i];
        setTimeout(() => {
          setActive(item.id);
          window.scrollTo({
            top: document.getElementById(item.id).offsetTop,
            behavior: "smooth",
          });
        }, 200 * count);
      }
    } else {
      for (let i = currentNavId; i <= targetId; i++) {
        count++;
        const item = navItems[i];
        setTimeout(() => {
          setActive(item.id);
          window.scrollTo({
            top: document.getElementById(item.id).offsetTop,
            behavior: "smooth",
          });
        }, 200 * count);
      }
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-[#0b111e] z-50 px-6 py-3 shadow-lg rounded-full">
      <div className="flex flex-row gap-8 justify-center items-center">
        {navItems.map(({ id, icon: Icon }) => (
          <a href={`#${id}`} key={id}>
            <Icon
              className={`cursor-pointer nav__link ${
                active === id ? "active-link" : ""
              }`}
              onClick={() => handleChangeNav(id)}
            />
          </a>
        ))}
      </div>
    </div>
  );
};

export default StickyNavbar;
