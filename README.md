# 🌟 Priyanshi Portfolio — Spring Boot

A modern, dark-neon themed personal portfolio website built with **Java Spring Boot + Thymeleaf**.

---

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.8+

### Run the App

```bash
cd priyanshi-portfolio
mvn clean install

mvn spring-boot:run
```

Open: **http://localhost:8082**

---

## 📁 Project Structure

```
priyanshi-portfolio/
├── src/main/
│   ├── java/com/priyanshi/
│   │   ├── PortfolioApplication.java      # Main entry point
│   │   ├── controller/
│   │   │   └── PortfolioController.java   # Routes + Contact + Chatbot
│   │   └── model/
│   │       └── ContactMessage.java        # Contact form model
│   └── resources/
│       ├── templates/
│       │   └── index.html                 # Full Thymeleaf template
│       ├── static/
│       │   ├── css/
│       │   │   └── style.css              # Dark neon theme CSS
│       │   ├── js/
│       │   │   └── main.js                # Particles, typing, chatbot, etc.
│       │   ├── images/
│       │   │   └── priyanshi.heic         # Profile photo
│       │   └── assets/
│       │       └── Priyanshi_Resume.pdf   # Resume
│       └── application.properties
└── pom.xml
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌙 Dark/Light Mode | Smooth theme toggle with localStorage |
| ⭐ Particle Background | 120 interactive particles with mouse repulsion |
| 🖱️ Custom Cursor | Glowing cursor with hover effects |
| ⌨️ Typing Effect | Animated role switching with smooth transitions |
| 📊 Skill Bars | Animated progress bars on scroll |
| 🔢 Counter Animation | Smooth number counting for stats |
| 🤖 AI Chatbot | Smart bot that answers questions about Priyanshi |
| 📬 Contact Form | Validated form with Spring Boot backend |
| 🖼️ Gallery | College + School memory sections with lightbox |
| 📱 Responsive | Fully mobile-responsive design |
| 🔄 Scroll Animations | AOS library with smooth reveals |

---

## 🎨 Design Theme

- **Style**: Dark Cyberpunk / Holographic Neon
- **Colors**: Deep navy bg + Cyan/Purple/Pink accents
- **Fonts**: Syne (display) + DM Sans (body) + Fira Code (mono)
- **Animations**: Particle canvas + CSS transitions + AOS

---

## 📸 Adding Gallery Photos

To add real photos to the gallery sections, place your images in:
- `src/main/resources/static/images/gallery/college/` for college photos
- `src/main/resources/static/images/gallery/school/` for school photos

Then update the gallery items in `index.html` to reference your images:
```html
<div class="gallery-item" onclick="openLightbox(this)">
  <img src="/images/gallery/college/my-photo.jpg" alt="Caption" />
  ...
</div>
```

---

## 📧 Enable Contact Form Email

In `application.properties`, uncomment and fill in:
```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=priyanshiprashar0@gmail.com
spring.mail.password=YOUR_APP_PASSWORD
```
Then update `PortfolioController.java` to inject and use `JavaMailSender`.

---

Built with ❤️ using Spring Boot • Thymeleaf • Vanilla JS
