import React from 'react';
import { ArrowUpRight, Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials container section">
      <div className="testimonials-header">
        <h2 className="testimonials-title">
          What top-tier companies<br />tell about our product
        </h2>
        <p className="testimonials-desc">
          Join the growing number of businesses and companies that have experienced the
          transformative impact of our chatbot services.
        </p>
      </div>

      <div className="testimonials-card card">
        <div className="testimonials-content">
          <div className="testimonial-image-container">
            {/* Placeholder for the user image, we can just use a colored block or a stock image URL */}
            <div className="testimonial-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80)' }}>
              <div className="testimonial-author">
                <h4>Mbida Messi</h4>
                <p>Founder ERC Music Market Store</p>
              </div>
            </div>
          </div>
          
          <div className="testimonial-text-container">
            <div className="testimonial-quote-box">
              <div className="quote-bg-shape">
                <div className="quote-bg-left"></div>
                <div className="quote-bg-right"></div>
                <div className="quote-patch-top"></div>
                <div className="quote-patch-bottom"></div>
              </div>
              <div className="quote-content-inner">
                <div className="quote-badge">
                  <span className="quote-icon-circle"><Quote size={12} fill="white" color="white" /></span> Client Testimonial
                </div>
                <p className="quote-text">
                  I was amazed by the level of assistance I received from the AI Chatbot provided by ROTAR AI. It quickly understood my questions and provided accurate and helpful responses.
                </p>
              </div>
            </div>
            
            <div className="testimonial-controls">
              <div className="pagination">1 / 4</div>
              <button className="btn btn-dark">
                See more testimoni <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
