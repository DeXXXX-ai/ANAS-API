import React from 'react';
import '../pages/styles/Home.css';

const Home: React.FC = () => (
  <main className="home-root">
    <div className="container">
      <section className="home-hero">
        <h1 className="home-title">Steakz</h1>
        <h2 className="home-subtitle">Smart Grilling. Smarter Systems.</h2>
        <p className="home-desc">Experience the future of dining with Steakz’s digital-first, data-driven restaurant management.</p>
        <a href="/menu" className="home-cta">View Our Menu</a>
      </section>
      <section className="home-cards">
        <article className="home-card" aria-labelledby="bestsellers-title">
          <h2 id="bestsellers-title" className="home-card-title">Live Bestsellers</h2>
          <ul className="home-list">
            <li>🥩 Ribeye Steak</li>
            <li>🥩 Filet Mignon</li>
            <li>🥗 Caesar Salad</li>
          </ul>
        </article>
        <article className="home-card" aria-labelledby="efficiency-title">
          <h2 id="efficiency-title" className="home-card-title">Efficiency Highlights</h2>
          <ul className="home-list">
            <li>⏱ Avg. Orders/Hour: 18</li>
            <li>👩‍🍳 Top Staff: Maria G.</li>
            <li>📦 Inventory Turnover: +15%</li>
          </ul>
        </article>
        <article className="home-card" aria-labelledby="values-title">
          <h2 id="values-title" className="home-card-title">Company Values</h2>
          <ul className="home-list">
            <li>🔍 Data-driven</li>
            <li>🤝 Ethical</li>
            <li>⚡ Efficient</li>
            <li>🔒 Transparent</li>
          </ul>
        </article>
      </section>
    </div>
  </main>
);

export default Home;

