from flask import Flask, render_template, request, redirect, url_for, flash
import urllib.parse
import os

app = Flask(__name__)
app.secret_key = 'change-this-to-a-secure-random-key'


@app.route('/', methods=['GET', 'POST'])
def index():

    # -----------------------------
    # Handle Contact Form Submission
    # -----------------------------
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        subject = request.form.get('subject', 'Contact from Portfolio').strip()
        message = request.form.get('message', '').strip()

        if not name or not email or not message:
            flash('Please fill all required fields.', 'error')
            return redirect(url_for('index'))

        body = f"""
Name: {name}
Email: {email}

Message:
{message}
"""
        mailto_link = (
            f"mailto:jasinjoji@gmail.com"
            f"?subject={urllib.parse.quote(subject)}"
            f"&body={urllib.parse.quote(body)}"
        )

        return redirect(mailto_link)

    # -----------------------------
    # Resume / Portfolio Data
    # -----------------------------
    resume = {
        "name": "Jasin Joji",
        "title": "Full-Stack Developer | AI & Automation Enthusiast",

        "about": (
            "I am a Computer Science student with a strong passion for full-stack "
            "web development and AI-driven solutions. I enjoy building scalable, "
            "real-world applications that combine clean design with intelligent systems."
        ),
        "skills": [
            "Python", "Django", "Flask",
            "HTML", "CSS", "JavaScript",
            "Git", "MySQL"
        ],

        "soft_skills": [
            "Problem Solving",
            "Communication",
            "Time Management",
            "Adaptability"
        ],

                
        "education": [
            {
                "title": "Master of Computer Applications (MCA)",
                "subtitle": "Rajagiri College of Social Sciences (2025 – 2027)"
            },
            {
                "title": "Bachelor in Computer Science",
                "subtitle": "Little Flower College, Guruvayur (2022 – 2025) — 7.9 CGPA"
            },
            {
                "title": "Higher Secondary School",
                "subtitle": "St. Anthony’s HSS, Pudukkad (2020 – 2022) — 92%"
            },
            {
                "title": "High School (ICSE)",
                "subtitle": "Mary Matha ICSE School, Pudukkad (2020) — 90%"
            }
        ],
        "projects": [
                {
                    "title": "Fabric Defect Segmentation",
                    "desc": "A web-based system that detects and segments fabric defects from images using deep learning, helping automate quality inspection and reduce manual effort in textile manufacturing.",
                    "tech": [
                        "Python",
                        "Deep Learning",
                        "CNN",
                        "Image Processing"
                    ],
                    "tag": "Deep learning"

                },


                {
                    "title": "Mentor–Mentee Platform (Ongoing)",
                    "desc": "A Django-based mentorship platform featuring user dashboards, messaging, mentor matching, and progress tracking.",
                    "tech": ["Python", "Django", "MySQL"],
                    "tag": "Full-Stack"
                },
                {
                    "title": "Petra-Internship Work",
                    "desc": "Currently Working on an all-in-one pet-care platform, collaborating with product and marketing teams to support platform growth and user engagement.",
                    "tech": ["Python", "Django"],
                    "tag": "Full-Stack"
                },
                {
                    "title": "Grapesgenix-Full Stack Internship",
                    "desc": "Contributed to web application development using Python and Django, focusing on core features and CRUD-based data management.",
                    "tech": ["Python", "Django"],
                    "tag": "Industry Experience"
                },

                {
                    "title": "E-Commerce Web Platform",
                    "desc": "A full-stack e-commerce web application that enables users to browse products, manage carts, and place orders through an intuitive interface. The platform includes user authentication, product management, and order handling, providing a complete online shopping experience.",
                    "tech": ["Python", "Django", "HTML", "CSS", "JavaScript", "MySQL"],
                    "tag": "Full-Stack"
                },

                {
                    "title": "MoodSpeak AI",
                    "desc": "An AI-based mood detection system that analyzes user text using NLP techniques to identify emotional states and generate mental wellness insights.",
                    "tech": ["Python", "NLP", "Machine Learning"],
                    "tag": "Applied AI"
                }
            ]
    }
    return render_template("index.html", resume=resume)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
