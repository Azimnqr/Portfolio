import React from "react";

function Contacts({ lang }) {
  // Сенин байланыш номурларың / шилтемелериңди кой
  const whatsappNumber = "+996507956682"; // мисал үчүн
  const telegramUsername = "azimnqr"

  return (
    <section className="contacts" id="contacts">
      <h2>{lang === "KG" ? "Байланыш" : "Контакты"}</h2>
      
      <div className="contact-buttons">
        <a 
          href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="contact-btn whatsapp"
        >
          {lang === "KG" ? "WhatsApp аркылуу жазуу" : "Написать в WhatsApp"}
        </a>
        <a 
          href={`https://t.me/${telegramUsername}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="contact-btn telegram"
        >
          {lang === "KG" ? "Telegram аркылуу жазуу" : "Написать в Telegram"}
        </a>
      </div>

      <form>
        <input type="text" placeholder={lang === "KG" ? "Атыңыз" : "Имя"} />
        <input type="email" placeholder="Email" />
        <textarea placeholder={lang === "KG" ? "Сураныч билдирүү" : "Сообщение"}></textarea>
        <button type="submit">{lang === "KG" ? "Жөнөтүү" : "Отправить"}</button>
      </form>
    </section>
  );
}

export default Contacts;
