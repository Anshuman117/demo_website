import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import './Features.css';

const Features = () => {
  return (
    <section className="features container section">
      <div className="features-wrapper card">
        <div className="features-grid">
          {/* Left Column */}
          <div className="left-col">
            <div className="features-header">
              <div className="features-title-area">
                <h2 className="features-title">
                  Deliver a high- <br />
                  quality{' '}
                  <span className="feature-customer">
                    customer
                  </span>
                  <br />
                  <div className="inline-flex items-center">
                    <span className="feature-experience">
                      experience
                    </span>
                    <div className="toggle-icon-arrow">
                      <ArrowDownRight size={28} strokeWidth={2.5} />
                    </div>
                  </div>
                </h2>
                <p className="features-description">
                  Embrace AI chatbot technology in a GPT-4-supported communication
                  tool to help your customers, empower your team, and reduce your
                  workload.
                </p>
              </div>
            </div>

            <div className="feature-card left-card">
              <div className="integration-bg"></div>
              <div className="integration-logos">
                <div className="logo-circle notion">
                  <img src="/notion.png" alt="Notion" className="integration-icon" />
                </div>
                <div className="logo-circle evernote">
                  <img src="/notes.png" alt="Evernote" className="integration-icon" />
                </div>
                <div className="logo-circle g-meet">
                  <img src="/meet.png" alt="Google Meet" className="integration-icon" />
                </div>
                <div className="logo-circle teams">
                  <img src="/teams.png" alt="Microsoft Teams" className="integration-icon" />
                </div>
              </div>
              <div className="feature-card-content overlay">
                <h3>Automate your workflow with our integrations</h3>
                <p>
                  Connect Rotar AI with your customer service, sales, marketing, and
                  recruitment tools using our user-friendly API, webhooks, or Zapier
                  integration.
                </p>
              </div>
            </div>
          </div>

          {/* Middle Column */}
          <div className="middle-col">
            <div className="feature-card middle-top">
              <div className="chat-mock">
                <div className="chat-user">
                  <div className="avatar"></div>
                  <span>James Kokolomel</span>
                </div>
                <div className="chat-bubble user">I've forgotten my password</div>
                <div className="chat-bot">
                  <img src="/Group 601.png" alt="Rotar Robot" className="bot-avatar" style={{ objectFit: 'contain', background: 'none' }} />
                  <span>Rotar Robot</span>
                </div>
                <div className="chat-bubble bot">
                  No worries, we've all been in a melancholy situation like that. To reset your password, go to the login page...
                </div>
              </div>
              <div className="feature-card-content">
                <h3>Boost conversations 96% with AI</h3>
                <p>Our AI-powered chatbots and automation tools are here to help.</p>
              </div>
            </div>

            <div className="feature-card card-dark middle-bottom" style={{ padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/Card (1).png" alt="Centralize Communication" style={{ width: '100%', height: '100%', objectFit: 'contain', imageRendering: '-webkit-optimize-contrast' }} />
            </div>
          </div>

          {/* Right Column */}
          <div className="right-col">
            <div className="feature-card card-light-green right-top">
              <h3>Always accessible with our live chat.</h3>
              <p>Enhance Communication with Real-Time Live Chat.</p>
              <div className="skeleton-chat">
                <div className="skel-row"><div className="skel-avatar"></div><div className="skel-line"></div></div>
                <div className="skel-line full"></div>
                <div className="skel-row"><div className="skel-avatar beige"></div><div className="skel-line"></div></div>
                <div className="skel-line full"></div>
              </div>
            </div>

            <div className="feature-card card-neon-green right-bottom">
              <div className="donut-chart">
                <div className="donut-inner">
                  <h2>12,5%</h2>
                  <span>CONVERSATION<br/>EMPLOYEE</span>
                </div>
              </div>
              <h3>Gain valuable insights from your audience</h3>
              <p>Statistics provide valuable insights into how customers interact with Rotar AI.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
