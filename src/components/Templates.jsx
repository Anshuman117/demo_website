import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Templates.css';

const Templates = () => {
  return (
    <section className="templates container section">
      <div className="templates-content">
        <div className="templates-left">
          <h2 className="templates-title">
            Use <span className="highlight-green">templates</span><br />
            to get started<br />
            your project
          </h2>
          
          <div className="template-categories">
            <button className="category-btn">E-Commerce</button>
            <button className="category-btn">Education</button>
            <button className="category-btn">Health Care</button>
            <button className="category-btn">Financial</button>
            <button className="category-btn">HR</button>
            <button className="category-btn">Tourism</button>
          </div>
        </div>

        <div className="templates-right">
          <div className="template-cards-wrapper">
            {/* Card 1 */}
            <div className="template-card">
              <div className="template-mock">
                <div className="mock-chat-bubble white">
                  Great Happy yo help find the right plan for you 🎯. What are you lookin to do with Rotar AI
                </div>
                <div className="mock-chat-bubble green">
                  Get more customer on my website page
                </div>
              </div>
              <div className="template-info">
                <h3>Chatbot for Marketing</h3>
                <p>Provide recommendations and process transactions in a chat.</p>
                <button className="btn btn-dark w-full">
                  Try template for free <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="template-card">
              <div className="template-mock">
                <div className="mock-chat-bubble white">
                  You have qualified for the next round of interview, Alvarez! Please let me know your availability 🌟
                </div>
                <div className="mock-chat-bubble green">
                  Any time between 2 to 5 PM tomorrow
                </div>
              </div>
              <div className="template-info">
                <h3>Chatbot for HR</h3>
                <p>Find talent and interact with candidates in an innovative way</p>
                <button className="btn btn-dark w-full">
                  Try template for free <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

             {/* Card 3 (Partial) */}
             <div className="template-card">
              <div className="template-mock">
                <div className="mock-chat-bubble white">
                  Great Happy yo help find the right plan for you 🎯. What are you lookin to do with Rotar AI
                </div>
                <div className="mock-chat-bubble green">
                  Get more customer on my website page
                </div>
              </div>
              <div className="template-info">
                <h3>Chatbot for Sales</h3>
                <p>Optimise your sales funnel and give your customers...</p>
                <button className="btn btn-dark w-full">
                  Try template for free <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Templates;
