import React from "react";
import FreeTrialPopup from "./FreeTrialPopup";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <section className="section hero">
        <div className="hero-left">
          <div className="hero-badge">Calm Minds, Happy Hearts</div>
          <h1>Mindfulness & Meditation for Kids (4–14)</h1>
          <p>
            Fun, story-based meditations that build focus, kindness, and confidence.
            Safe, ad-free, and crafted with child development experts.
          </p>
          <div className="hero-actions">
            <FreeTrialPopup />
            <button className="hero-btn hero-btn--ghost">Explore Programs</button>
          </div>
          <div className="hero-tags">
            <span>Focus</span>
            <span>Better Sleep</span>
            <span>Calm</span>
            <span>Empathy</span>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-journey">
            <div className="today-journey-label">Today's Journey</div>
            <ul>
              <li>Dragonly Breath <span className="emoji">🐉</span></li>
              <li>Starry Sleep <span className="emoji">⭐</span></li>
              <li>Happy Star Day <span className="emoji">😊</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Why Mindery Kids?</h2>
        <p>
          Children learn best through what delights. Our science-based game adventures
          support lifelong mindfulness, focus, kindness, and sleep skills.
        </p>
        <div className="why-benefits">
          <div>
            <strong>Guided Adventures</strong>
            <p>Follow fun voices and explore new worlds where kindness, focus, and calm are superpowers.</p>
          </div>
          <div>
            <strong>Tools for Big Feelings</strong>
            <p>Kind, expert-led tips for navigating anxiety, sleep, and more. Bite-sized, in-the-moment support.</p>
          </div>
          <div>
            <strong>Peace-of-mind</strong>
            <p>Ad-free safe, private content, and flexible controls for the grown-ups in your crew.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Programs for Every Age</h2>
        <div className="programs-grid">
          <div className="program-card">
            <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80" alt="Little Explorers" />
            <div>
              <h3>Little Explorers (4-6)</h3>
              <p>
                Three- to five-minute stories with animal friends that teach healthy breathing, noticing calm, and gentle self-reflection.
              </p>
              <div className="tags"><span>Cosy Corner</span> <span>Calm Music</span> <span>Sticker Badges</span></div>
            </div>
          </div>
          <div className="program-card">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" alt="Brave Thinkers" />
            <div>
              <h3>Brave Thinkers (7-10)</h3>
              <p>
                Mindset stories, focus tunes, and kindness practices that build confidence and classroom readiness.
              </p>
              <div className="tags"><span>Focus Timer</span> <span>Gratitude Notes</span> <span>Streak Rewards</span></div>
            </div>
          </div>
          <div className="program-card">
            <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80" alt="Calm & Curious" />
            <div>
              <h3>Calm & Curious (11-14)</h3>
              <p>
                Longer meditations, mythic adventures, and sleep stories for deeper rest and emotional balance.
              </p>
              <div className="tags"><span>10+ Meditat Mins</span> <span>Sleep Stories</span> <span>Goal Cards</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Built for Kids, Loved by Parents</h2>
        <div className="features-flex">
          <div>
            <strong>Ad-Free & Safe</strong>
            <p>Child-first design with privacy controls and zero ads, forever.</p>
          </div>
          <div>
            <strong>Rewards that Motivate</strong>
            <p>
              Stickers, games, goal streaks. Science-backed healthy habits for lifelong benefits.
            </p>
          </div>
          <div>
            <strong>Offline Access</strong>
            <p>Download favorite resources for anytime access.</p>
          </div>
          <div>
            <strong>Sleep Mode</strong>
            <p>
              Fade out music and slow stories help kids drift peacefully.
            </p>
          </div>
          <div>
            <strong>Classroom Friendly</strong>
            <p>
              Teachers get tools to enable short mindful moments in class.
            </p>
          </div>
          <div>
            <strong>Multi-Child Profile</strong>
            <p>
              Add profiles for more than one child in the same home.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Why Choose Mindery Kids Over Others?</h2>
        <div className="pricing-table-container">
          <table className="pricing-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Mindery Kids</th>
                <th>Other Apps</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Child-Privacy Guided Meditation</td>
                <td>✔️</td>
                <td>❌</td>
              </tr>
              <tr>
                <td>Safe & Ad-Free Content</td>
                <td>✔️</td>
                <td>❌</td>
              </tr>
              <tr>
                <td>Science-Based Tools</td>
                <td>✔️</td>
                <td>🔸</td>
              </tr>
              <tr>
                <td>Parent & Teacher Support</td>
                <td>✔️ Guides, printables, program insights</td>
                <td>❌ Limited or none</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing plans */}
      <section className="section">
        <h2>Choose Your Plan</h2>
        <div className="plans-grid">
          <div className="plan-card">
            <span className="plan-label">Starter</span>
            <div className="plan-price">Free</div>
            <ul>
              <li>2 guided meditations</li>
              <li>Chill music stories</li>
              <li>No card required</li>
            </ul>
            <button className="plan-btn">Get Started</button>
          </div>
          <div className="plan-card">
            <span className="plan-label">Premium</span>
            <div className="plan-price">₹299/mo</div>
            <ul>
              <li>Unlock all features</li>
              <li>Personalized journeys</li>
              <li>Progress rewards</li>
              <li>Shareable guides for parents</li>
            </ul>
            <button className="plan-btn plan-btn--highlight">Upgrade Now</button>
          </div>
          <div className="plan-card">
            <span className="plan-label">Family</span>
            <div className="plan-price">₹499/mo</div>
            <ul>
              <li>Unlock all features</li>
              <li>Multi-child profiles</li>
              <li>Premium parent support</li>
            </ul>
            <button className="plan-btn">Start Family</button>
          </div>
        </div>
      </section>

      {/* Parent and teacher hub */}
      <section className="section hub-section">
        <h2>Parent & Teacher Hub</h2>
        <p>
          Practical guides, printable modules, and program insights so all grownups can support mindfulness at home and in school.
        </p>
        <div className="hub-links">
          <a href="#!">Download Starter Kit (PDF)</a>
          <a href="#!">7-Day Calm Plan</a>
          <a href="#!">Classroom Pack</a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <h2>What Families Say</h2>
        <div className="testimonials">
          <div>
            <div className="stars">★★★★★</div>
            <p>
              “It’s so kid-friendly, peaceful. My children have made this their favorite part of our routine.”<br />
              — Robin K.
            </p>
          </div>
          <div>
            <div className="stars">★★★★★</div>
            <p>
              “It’s simple! I notice better behaviour. Bedtime is faster.”<br />— Natasha S.
            </p>
          </div>
          <div>
            <div className="stars">★★★★★</div>
            <p>
              “Our kids even use the transition games when they start getting wiggly or frustrated.”<br />— Charlie T.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq">
          <div>
            <strong>What ages is this for?</strong>
            <p>4-14 years old.</p>
          </div>
          <div>
            <strong>How long are the sessions?</strong>
            <p>Short, playful guided stories 3-12 minutes.</p>
          </div>
          <div>
            <strong>Is the app ad-free and safe?</strong>
            <p>
              Yes. We designed the platform for kids, clear privacy controls, and parent controls.
            </p>
          </div>
          <div>
            <strong>Can schools use it?</strong>
            <p>Yes! Download the free teacher resources.</p>
          </div>
        </div>
      </section>

      {/* Footer call to action */}
      <section className="section final-cta">
        <h2>Start Your Child’s Mindfulness Journey</h2>
        <p>Try free. Build focus, kind hearts, and more—one mindful practice a day.</p>
        <div>
          <button className="cta-btn">Create Account</button>
          <button className="cta-btn cta-btn--ghost">Download App</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>© 2025 Topmind Care</div>
        <div className="footer-links">
          <a href="#!">Instagram</a>
          <a href="#!">YouTube</a>
          <a href="#!">X</a>
        </div>
        <div className="footer-links">
          <a href="#!">Privacy</a>
          <a href="#!">Terms</a>
        </div>
      </footer>
    </div>
  );
}
export default Home;
