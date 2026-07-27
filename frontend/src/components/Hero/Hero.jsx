import "./Hero.css";
function Hero(){
    return (
        <section className="hero">
            <h1>Every Journey Tells a Story</h1>
            <p>
                Discover the world with our exclusive travel experiences.
            </p>
            <input type="text"
            placeholder="Search destinations..."
            />
            <button>Explore</button>

        </section>
    );
}
export default Hero;