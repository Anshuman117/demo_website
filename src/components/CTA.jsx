import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta container section">
      <div className="cta-wrapper">
        <div className="cta-bg-shape">
          <div className="cta-bg-middle"></div>
          <div className="cta-bg-top"></div>
          <div className="cta-bg-bottom"></div>
          <div className="cta-patch-top"></div>
          <div className="cta-patch-bottom"></div>
        </div>

        <div className="cta-bg-circles">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
          <div className="circle circle-4"></div>
          <div className="circle circle-5"></div>
        </div>
        
        <div className="cta-content">
          <div className="cta-left">
            <h2 className="cta-title">
              Take control of your productivity<br />
              with a GPT-4 chatbot now
            </h2>
            <div className="cta-bottom-row">
              <p className="cta-desc">
                Transform your Customer Service with Rotar's AI and<br />
                GPT-4 Powered Chatbot Solution. Try it free now.
              </p>
              <div className="cta-buttons">
                <button className="btn btn-dark">
                  Book a Demo <ArrowUpRight size={20} />
                </button>
                <button className="btn btn-outline-dark">
                  Contact Us <Phone size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
