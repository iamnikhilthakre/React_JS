import React from "react";
import "../assets/About.css"
import { NavLink } from "react-router-dom";

const AboutUs = () => {
    return (
        <div className="about-container">

            <section className="heroabout">
                <h1>About Us</h1>
                <p className="tagline">
                    Stories, ideas, and honest perspectives from real experiences.
                </p>
            </section>

            <section className="story container">
                <h2>Our Story</h2>
                <p>
                    This blog didn’t start as a business idea — it started as a habit.
                    Late nights, random thoughts, half-written notes in a phone, and a
                    desire to make sense of everyday life.
                </p>
                <p>
                    Back in 2022, what began as a simple journaling routine slowly turned
                    into something bigger. Friends started reading. Then strangers. And
                    suddenly, those personal reflections became shared experiences.
                </p>
                <p>
                    We realized something powerful — people don’t just want polished
                    content. They want real stories. Honest struggles. Unfiltered lessons.
                </p>
            </section>

            <section className="mission container">
                <h2>What We Believe</h2>
                <div className="cards">
                    <div className="card shadow">
                        <h3>Authenticity</h3>
                        <p>No fake perfection. Just real thoughts, real journeys.</p>
                    </div>
                    <div className="card shadow">
                        <h3>Consistency</h3>
                        <p>Growth comes from showing up — even on imperfect days.</p>
                    </div>
                    <div className="card shadow">
                        <h3>Connection</h3>
                        <p>Stories connect people more than facts ever can.</p>
                    </div>
                </div>
            </section>

            <section className="journey container">
                <h2>The Journey Ahead</h2>
                <p>
                    This space is constantly evolving. What started as one voice is slowly
                    becoming a community of thinkers, learners, and storytellers.
                </p>
                <p>
                    Whether you're here to learn, reflect, or just pass time meaningfully —
                    you're part of this journey now.
                </p>
            </section>

            <section className="cta ">
                <h2>Be Part of the Story</h2>
                <p>
                    Read, share, or just stay a while. Sometimes, the right words find you
                    at the right time.
                </p>
                <NavLink to="/bloglist"><button>Explore Blogs</button></NavLink>
            </section>

        </div>
    );
};

export default AboutUs;