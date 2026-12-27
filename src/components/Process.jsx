import { processSteps } from '../data/portfolio.js';
import { Reveal } from '../hooks/useReveal.jsx';

export default function Process() {
  return (
    <section className="section section--tint" id="process">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2 className="section__title">
            Four clear steps. <em>One shared direction.</em>
          </h2>
          <p className="section__lead">
            You know the scope, the cost and what comes next before the build starts.
          </p>
        </Reveal>

        <ol className="steps">
          {processSteps.map((step, i) => (
            <Reveal as="li" className="step" key={step.no} style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="step__no">{step.no}</span>
              <div className="step__body">
                <h3>{step.title}</h3>
                <p className="step__sub">{step.subtitle}</p>
                <p>{step.desc}</p>
                <p className="step__out">
                  <strong>You get:</strong> {step.outcome}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
