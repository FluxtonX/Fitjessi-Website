import React, { useState } from 'react';
import './App.css';
import femaleModelImage1 from './assets/8b5d592b-5471-43dd-bd4c-ee3db031aa3c_2x.png';
import femaleModelImage2 from './assets/new_fitjessie.png';
import logoImage from './assets/maker-logo.png';

/* ─── SVG Wave Background Component ─── */
function WaveBackground() {
  const meshLines = [];

  // Generate a cluster of wavy lines that swoop from top-left to center-right
  // matching the reference image's grid placement.
  for (let i = 0; i < 35; i++) {
    const yStart = i * 15 - 100; // Start lines spreading from the top-left
    
    // We create a cubic bezier curve that swoops down and to the right
    // The curve starts high on the left, dips down in the middle, and goes right
    const startX = -100;
    const startY = yStart;
    
    // Control points to create the swoop
    const cp1X = 300 + i * 10;
    const cp1Y = yStart + 200 + i * 5;
    
    const cp2X = 600 + i * 15;
    const cp2Y = yStart + 400 + i * 10;
    
    const endX = 1200;
    const endY = yStart + 500 + (i * 20);

    // Calculate opacity - fade out lines that are further out
    const opacity = 0.04 + (Math.sin(i / 35 * Math.PI) * 0.06);

    meshLines.push(
      <path
        key={`mesh-line-${i}`}
        className="mesh-line"
        d={`M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`}
        fill="none"
        stroke={`rgba(255, 255, 255, ${opacity.toFixed(3)})`}
        strokeWidth={1 + (i % 4 === 0 ? 0.5 : 0)}
      />
    );
  }

  return (
    <div className="wave-container">
      <svg className="wave-mesh sweep-layer" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {meshLines}
      </svg>
    </div>
  );
}

/* ─── Icon Components (matching the MadFit reference) ─── */
const IconYoutube = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="4"/>
    <polygon points="10,8 16,12 10,16"/>
  </svg>
);
const IconWorkout = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9"/>
    <path d="M8 12h8M12 8v8"/>
    <circle cx="12" cy="12" r="4"/>
  </svg>
);
const IconRecipe = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3C7.5 3 4 6 4 9c0 2 1 3.5 3 4.5V21h10v-7.5c2-1 3-2.5 3-4.5 0-3-3.5-6-8-6z"/>
    <path d="M9 21h6"/>
  </svg>
);
const IconExclusive = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="3"/>
    <polygon points="10,9 15,12 10,15"/>
    <line x1="3" y1="8" x2="21" y2="8"/>
  </svg>
);
const IconProgram = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19c0-3 4-5.5 8-5.5s8 2.5 8 5.5"/>
    <path d="M8 8c0 2 1.8 4 4 4s4-2 4-4-1.8-4-4-4-4 2-4 4"/>
  </svg>
);

/* ─── Main App ─── */
function App() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('semi-annually');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState(null);

  const planDetails = {
    'weekly': { label: 'WEEKLY', price: '$9.99', per: '/WEEK', small: 'USD', detail: '$9.99 usd\nbilled weekly' },
    'monthly': { label: 'MONTHLY', price: '$20.00', per: '/MONTH', small: 'USD', detail: '$20.00 usd\nbilled monthly' },
    'semi-annually': { label: 'SEMI-ANNUALLY', price: '$16.67', per: '/MONTH', small: 'USD', detail: <><s style={{color:'#a08b8c'}}>$179.94 usd</s> $99.99 usd<br/>billed semi-annually</>, badge: 'MOST POPULAR', badgeHighlight: '45% OFF' },
    'annually': { label: 'ANNUALLY', price: '$12.50', per: '/MONTH', small: 'USD', detail: <><s style={{color:'#a08b8c'}}>$359.88 usd</s> $149.99 usd<br/>billed annually</>, badge: 'BEST VALUE', badgeHighlight: '58% OFF' },
    'lifetime': { label: 'LIFETIME', price: '$299.99', per: 'USD', small: '', detail: '$299.99 usd\nbilled once' }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoginMode && !fullName) {
      setFullName('USER');
    }
    setIsLoggedIn(true);
  };

  const renderPricingCards = () => (
    <div className="pricing-cards">
      <label className={`pricing-card ${selectedPlan === 'weekly' ? 'selected' : ''}`} htmlFor="plan-weekly">
        <input type="radio" id="plan-weekly" name="plan" value="weekly" checked={selectedPlan === 'weekly'} onChange={() => { setSelectedPlan('weekly'); if (isLoggedIn) setCheckoutPlan('weekly'); }} />
        <div className="pricing-card-inner">
          <div className="pricing-left">
            <span className="pricing-label">WEEKLY</span>
            <div className="pricing-amount">
              <span className="price">$9.99</span>
              <span className="per">/WEEK<br /><small>USD</small></span>
            </div>
          </div>
          <div className="pricing-right">
            <span className="pricing-detail">$9.99 usd<br />billed weekly</span>
          </div>
        </div>
      </label>

      <label className={`pricing-card ${selectedPlan === 'monthly' ? 'selected' : ''}`} htmlFor="plan-monthly">
        <input type="radio" id="plan-monthly" name="plan" value="monthly" checked={selectedPlan === 'monthly'} onChange={() => { setSelectedPlan('monthly'); if (isLoggedIn) setCheckoutPlan('monthly'); }} />
        <div className="pricing-card-inner">
          <div className="pricing-left">
            <span className="pricing-label">MONTHLY</span>
            <div className="pricing-amount">
              <span className="price">$20.00</span>
              <span className="per">/MONTH<br /><small>USD</small></span>
            </div>
          </div>
          <div className="pricing-right">
            <span className="pricing-detail">$20.00 usd<br />billed monthly</span>
          </div>
        </div>
      </label>

      <label className={`pricing-card highlighted ${selectedPlan === 'semi-annually' ? 'selected' : ''}`} htmlFor="plan-semi">
        <input type="radio" id="plan-semi" name="plan" value="semi-annually" checked={selectedPlan === 'semi-annually'} onChange={() => { setSelectedPlan('semi-annually'); if (isLoggedIn) setCheckoutPlan('semi-annually'); }} />
        <div className="pricing-card-inner">
          <div className="pricing-left">
            <span className="pricing-label">SEMI-ANNUALLY</span>
            <span className="badge">MOST POPULAR <span className="badge-highlight">45% OFF</span></span>
            <div className="pricing-amount">
              <span className="price">$16.67</span>
              <span className="per">/MONTH<br /><small>USD</small></span>
            </div>
          </div>
          <div className="pricing-right">
            <span className="pricing-detail"><s>$179.94 usd</s> $99.99 usd<br />billed semi-annually</span>
          </div>
        </div>
      </label>

      <label className={`pricing-card ${selectedPlan === 'annually' ? 'selected' : ''}`} htmlFor="plan-annual">
        <input type="radio" id="plan-annual" name="plan" value="annually" checked={selectedPlan === 'annually'} onChange={() => { setSelectedPlan('annually'); if (isLoggedIn) setCheckoutPlan('annually'); }} />
        <div className="pricing-card-inner">
          <div className="pricing-left">
            <span className="pricing-label">ANNUALLY</span>
            <span className="badge badge-value">BEST VALUE <span className="badge-highlight">58% OFF</span></span>
            <div className="pricing-amount">
              <span className="price">$12.50</span>
              <span className="per">/MONTH<br /><small>USD</small></span>
            </div>
          </div>
          <div className="pricing-right">
            <span className="pricing-detail"><s>$359.88 usd</s> $149.99 usd<br />billed annually</span>
          </div>
        </div>
      </label>

      <label className={`pricing-card ${selectedPlan === 'lifetime' ? 'selected' : ''}`} htmlFor="plan-lifetime">
        <input type="radio" id="plan-lifetime" name="plan" value="lifetime" checked={selectedPlan === 'lifetime'} onChange={() => { setSelectedPlan('lifetime'); if (isLoggedIn) setCheckoutPlan('lifetime'); }} />
        <div className="pricing-card-inner">
          <div className="pricing-left">
            <span className="pricing-label">LIFETIME</span>
            <div className="pricing-amount">
              <span className="price">$299.99</span>
              <span className="per-inline">USD</span>
            </div>
          </div>
          <div className="pricing-right">
            <span className="pricing-detail">$299.99 usd<br />billed once</span>
          </div>
        </div>
      </label>
    </div>
  );

  if (isLoggedIn) {
    return (
      <div className="page-wrapper dashboard-page">
        <WaveBackground />
        <header className="hero-header">
          <div className="logo-wrap">
            <img src={logoImage} alt="FitJessie" className="logo-icon" />
            <span className="logo-text">FITJESSIE</span>
          </div>
        </header>

        <section className="dashboard-section">
          {/* Model overlaps the arch */}
          <div className="hero-model-wrap dashboard-model">
            <div className="hero-model-card-bg"></div>
            <img src={femaleModelImage2} alt="Fitness model" className="hero-model-img" />
          </div>

          <div className="dashboard-arch">
            <h1 className="dashboard-greeting">HI,<br />{fullName.toUpperCase() || 'USER'}</h1>
            <p className="dashboard-subtitle">Thank you for being a valued customer!</p>
            
            <p className="dashboard-subscribe-info">
              <strong>Subscribe for full access</strong><br/>
              Choose your plan. Automatically renews at the<br/>
              end of subscription period. Cancel anytime.
            </p>

            <div className="dashboard-pricing-container">
              {checkoutPlan ? (
                <div className="checkout-view">
                  <div className="checkout-top-bar">
                    <div className="checkout-selected-card">
                      <div className="pricing-card-inner">
                        <div className="pricing-left">
                          <span className="pricing-label" style={{color: '#d66a45'}}>{planDetails[checkoutPlan].label}</span>
                          <div className="pricing-amount">
                            <span className="price">{planDetails[checkoutPlan].price}</span>
                            {planDetails[checkoutPlan].small ? (
                              <span className="per">{planDetails[checkoutPlan].per}<br /><small>{planDetails[checkoutPlan].small}</small></span>
                            ) : (
                              <span className="per-inline">{planDetails[checkoutPlan].per}</span>
                            )}
                          </div>
                        </div>
                        <div className="pricing-right" style={{textAlign: 'right'}}>
                          <span className="pricing-detail">{planDetails[checkoutPlan].detail}</span>
                        </div>
                      </div>
                    </div>
                    <button className="checkout-close" onClick={() => setCheckoutPlan(null)}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>

                  <p className="checkout-subtitle">Pay with <strong style={{textDecoration: 'underline'}}>credit card</strong></p>

                  <div className="checkout-fields">
                    <div className="checkout-field field-card">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a08b8c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="field-icon"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                      <input type="text" placeholder="Card number" />
                      <button className="autofill-btn">Autofill <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></button>
                    </div>
                    
                    <div className="checkout-field field-has-label">
                      <label>Full name</label>
                      <input type="text" value={fullName || 'Afnan Khattak'} onChange={() => {}} />
                    </div>

                    <div className="checkout-field field-has-label">
                      <label>Country or region</label>
                      <select defaultValue="United Kingdom">
                        <option>United Kingdom</option>
                        <option>United States</option>
                      </select>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a08b8c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="field-chevron"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>

                    <div className="checkout-field">
                      <input type="text" placeholder="Address line 1" />
                    </div>
                  </div>
                </div>
              ) : (
                renderPricingCards()
              )}
            </div>

            <button className="logout-btn" onClick={() => { setIsLoggedIn(false); setCheckoutPlan(null); }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Log out
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      {/* ━━━━━━━━━━━━━━━━━━ HERO SECTION ━━━━━━━━━━━━━━━━━━ */}
      <section className="hero-section" id="hero">
        <WaveBackground />

        {/* Logo */}
        <header className="hero-header">
          <div className="logo-wrap">
            <img src={logoImage} alt="FitJessie" className="logo-icon" />
            <span className="logo-text">FITJESSIE</span>
          </div>
        </header>

        {/* Model */}
        <div className="hero-model-wrap">
          <div className="hero-model-card-bg"></div>
          
          {/* Floating UI Badges for Premium Look */}
          <div className="floating-badge badge-left">
            <div className="badge-icon">🔥</div>
            <div className="badge-text">
              <strong>100k+</strong>
              <span>Active Members</span>
            </div>
          </div>
          
          <img
            src={femaleModelImage2}
            alt="Fitness model in yoga pose"
            className="hero-model-img"
          />

          <div className="floating-badge badge-right">
            <div className="badge-stars">⭐⭐⭐⭐⭐</div>
            <div className="badge-text">
              <strong>4.9/5</strong>
              <span>App Store Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━ PLANS SECTION ━━━━━━━━━━━━━━━━━━ */}
      <section className="plans-section" id="plans">
        <div className="plans-grid">
          {/* LEFT — Sign Up Free */}
          <div className="plan-column plan-free">
            <h2 className="plan-title">SIGN UP &<br />GET FOR FREE</h2>
            <div className="plan-icons">
              <IconYoutube />
              <IconWorkout />
              <IconRecipe />
            </div>
            <div className="plan-features">
              <div className="feature-item">
                <strong>Unlimited</strong>
                <span>Free YouTube<br/>workouts</span>
              </div>
              <div className="feature-item">
                <strong>7 days</strong>
                <span>Workout activity<br/>tracking</span>
              </div>
              <div className="feature-item">
                <strong>3 days</strong>
                <span>Full access<br/>to all recipes</span>
              </div>
            </div>
            <p className="plan-cta-text">
              {isLoginMode ? (
                <>
                  Don't have an account? <a href="#" className="link-underline" onClick={(e) => { e.preventDefault(); setIsLoginMode(false); }}>Sign up</a>
                </>
              ) : (
                <>
                  Enter your details here to sign up.<br />
                  Already have an account? <a href="#" className="link-underline" onClick={(e) => { e.preventDefault(); setIsLoginMode(true); }}>Log in</a>
                </>
              )}
            </p>

            {/* Form */}
            <form className="signup-form" onSubmit={handleSubmit}>
              {!isLoginMode && (
                <input
                  id="fullname-input"
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              )}
              <input
                id="email-input"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                id="password-input"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              
              {isLoginMode ? (
                <div style={{textAlign: 'right', marginBottom: '24px', marginTop: '-8px'}}>
                  <a href="#" style={{fontSize: '14px', fontWeight: '500', color: '#3d2c2e', textDecoration: 'none'}}>Forgot password?</a>
                </div>
              ) : (
                <p className="form-hint">The password must be at least 6 characters</p>
              )}

              <button type="submit" className="btn-primary" style={{backgroundColor: isLoginMode ? '#1e1e24' : '', color: isLoginMode ? '#fff' : ''}}>
                {isLoginMode ? 'LOG IN' : 'CREATE ACCOUNT'}
              </button>
              
              {!isLoginMode && (
                <p className="form-terms">
                  By signing up you agree to our <a href="#" className="link-underline">Terms & conditions</a>.
                </p>
              )}
            </form>
          </div>

          {/* Divider */}
          <div className="plan-divider-wrap">
            <div className="plan-divider"></div>
          </div>

          {/* RIGHT — Subscribe */}
          <div className="plan-column plan-premium">
            <h2 className="plan-title">SUBSCRIBE<br />FOR FULL ACCESS</h2>
            <div className="plan-icons">
              <IconExclusive />
              <IconProgram />
              <IconYoutube />
              <IconWorkout />
              <IconRecipe />
            </div>
            <div className="plan-features">
              <div className="feature-item">
                <strong>700+</strong>
                <span>Exclusive real-<br/>time workouts</span>
              </div>
              <div className="feature-item">
                <strong>25+</strong>
                <span>Programs<br/>and challenges</span>
              </div>
              <div className="feature-item">
                <strong>Unlimited</strong>
                <span>Access to recipes<br/>and tracking</span>
              </div>
            </div>
            <p className="plan-cta-text">
              Choose your plan. Automatically renews at the<br />
              end of subscription period. Cancel anytime.
            </p>

            {/* Pricing Cards */}
            {renderPricingCards()}
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
