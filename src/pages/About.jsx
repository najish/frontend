
import './About.css'

import {
    FiShoppingBag,
    FiTruck,
    FiShield,
    FiHeart,
    FiHeadphones,
    FiAward,
    FiArrowRight,
    FiCheckCircle
} from 'react-icons/fi'

import { Link } from 'react-router-dom'
function About() {

    const features = [
        {
            icon: <FiShoppingBag />,
            title: 'Quality Products',
            description: 'Discover carefully selected products that deliver quality, value and reliability.'
        },
        {
            icon: <FiTruck />,
            title: 'Fast Delivery',
            description: 'Get your favourite products delivered to your doorstep with a smooth delivery experience.'
        },
        {
            icon: <FiShield />,
            title: 'Secure Shopping',
            description: 'Shop confidently with secure transactions and a commitment to protecting your information.'
        },
        {
            icon: <FiHeadphones />,
            title: 'Customer Support',
            description: 'Our focus is on making every shopping experience simple, helpful and hassle-free.'
        }
    ]

    const highlights = [
        'Easy and convenient online shopping',
        'A wide range of product categories',
        'Simple and secure checkout',
        'Customer-focused shopping experience',
        'Transparent order management',
        'Reliable customer assistance'
    ]

    return (
        <div className="about-page">

            {/* Hero Section */}
            <section className="about-hero">

                <div className="about-hero-content">

                    <span className="about-eyebrow">
                        WELCOME TO SMARTCART
                    </span>

                    <h1>
                        Shopping Made
                        <span> Smarter & Simpler.</span>
                    </h1>

                    <p>
                        Your everyday shopping destination. Discover products
                        you love, enjoy a seamless shopping experience and
                        get everything you need in one place.
                    </p>

                    <Link to="/products" className="about-hero-btn">
                        Explore Products
                        <FiArrowRight />
                    </Link>

                </div>

                <div className="about-hero-visual">

                    <div className="about-visual-circle">
                        <FiShoppingBag />
                    </div>

                    <div className="about-floating-card card-top">
                        <FiCheckCircle />
                        <span>Easy Shopping</span>
                    </div>

                    <div className="about-floating-card card-bottom">
                        <FiHeart />
                        <span>Made for You</span>
                    </div>

                </div>

            </section>

            {/* Our Story */}
            <section className="about-story">

                <div className="about-story-visual">
                    <div className="about-story-box">
                        <FiShoppingBag />
                        <span>SMARTCART</span>
                        <h2>Shop Better. Live Better.</h2>
                    </div>
                </div>

                <div className="about-story-content">

                    <span className="about-section-label">
                        OUR STORY
                    </span>

                    <h2>
                        Making Everyday Shopping
                        <span> Better for Everyone.</span>
                    </h2>

                    <p>
                        At SmartCart, we believe shopping should be simple,
                        convenient and enjoyable. Finding the right products
                        shouldn't be complicated.
                    </p>

                    <p>
                        That's why we're building a platform that brings
                        products, convenience and a seamless shopping
                        experience together.
                    </p>

                    <p>
                        Whether you're shopping for everyday essentials or
                        something special, SmartCart aims to make your
                        experience easier at every step.
                    </p>

                </div>

            </section>

            {/* Why Choose Us */}
            <section className="about-features-section">

                <div className="about-section-heading">
                    <span className="about-section-label">
                        WHY SMARTCART
                    </span>

                    <h2>
                        Shopping Experience
                        <span> You Can Count On.</span>
                    </h2>

                    <p>
                        We focus on the things that make online shopping
                        convenient, comfortable and reliable.
                    </p>
                </div>

                <div className="about-features-grid">

                    {features.map((feature, index) => (

                        <div className="about-feature-card" key={index}>

                            <div className="about-feature-icon">
                                {feature.icon}
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>

                        </div>

                    ))}

                </div>

            </section>

            {/* Shopping Experience */}
            <section className="about-experience">

                <div className="about-experience-content">

                    <span className="about-section-label">
                        THE SMARTCART EXPERIENCE
                    </span>

                    <h2>
                        Everything You Need,
                        <span> All in One Place.</span>
                    </h2>

                    <p>
                        We want to make your shopping journey effortless.
                        From discovering products to receiving your order,
                        every step should feel simple.
                    </p>

                    <div className="about-highlights">

                        {highlights.map((item, index) => (
                            <div className="about-highlight" key={index}>
                                <FiCheckCircle />
                                <span>{item}</span>
                            </div>
                        ))}

                    </div>

                    <Link to="/products" className="about-experience-btn">
                        Start Shopping
                        <FiArrowRight />
                    </Link>

                </div>

                <div className="about-experience-visual">
                    <div className="about-experience-icon">
                        <FiAward />
                    </div>
                    <h3>Your Shopping Journey</h3>
                    <p>Convenience, quality and simplicity.</p>
                </div>

            </section>

            {/* Call To Action */}
            <section className="about-cta">

                <div>
                    <h2>Ready to Shop Smarter?</h2>
                    <p>
                        Explore SmartCart and discover a better way to shop.
                    </p>
                </div>

                <Link to="/products" className="about-cta-btn">
                    Explore Now
                    <FiArrowRight />
                </Link>

            </section>

        </div>
    )
}

export default About
