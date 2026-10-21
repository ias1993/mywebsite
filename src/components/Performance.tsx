import { performance as perf, type StepState } from '@/data/profile';
import { SectionHead } from './SectionHead';
import { LoadCurveIllustration } from './illustrations/LoadCurveIllustration';

const STATE_LABEL: Record<StepState, string> = {
  stable: 'Stable',
  slow: 'Slow',
  saturated: 'Saturated',
  errors: 'Errors',
  failing: 'Failing',
};

const MAX_P95 = Math.max(...perf.steps.map((s) => s.p95));

export function Performance() {
  return (
    <section className="blk" id="performance" data-name="Performance" aria-labelledby="performance-title">
      <div className="wrap">
        <SectionHead
          id="performance"
          eyebrow="Performance testing"
          title="Load and stress tested, breaking point found"
          intro={perf.intro}
          illustration={<LoadCurveIllustration />}
        />

        <ul className="core perf-areas" aria-label="Performance testing areas">
          {perf.areas.map((a) => (
            <li key={a} className="chip f">
              {a}
            </li>
          ))}
        </ul>

        <div className="perf-tests">
          {perf.tests.map((t) => (
            <article className={`perf-test ${t.tone}`} key={t.kind}>
              <div className="perf-test-top">
                <h3 className="f">{t.kind}</h3>
                <span className="perf-setup">{t.setup}</span>
              </div>
              <p className="perf-verdict">{t.verdict}</p>
              <dl className="perf-figs">
                {t.figures.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>
                      {f.value}
                      <small>{f.unit}</small>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="f perf-body">{t.body}</p>
            </article>
          ))}
        </div>

        <div className="console perf-console">
          <div className="console-top">
            <i />
            <i />
            <i />
            <span>locust — stepped stress test · 20 → 200 users</span>
          </div>
          <div className="perf-scroll">
            <table className="perf-table">
              <caption className="sr-only">Stress test results for each user step</caption>
              <thead>
                <tr>
                  <th scope="col">Users</th>
                  <th scope="col">Requests/s</th>
                  <th scope="col">Median</th>
                  <th scope="col">P95</th>
                  <th scope="col">Failures/s</th>
                  <th scope="col">State</th>
                </tr>
              </thead>
              <tbody>
                {perf.steps.map((s) => (
                  <tr key={s.users} className={s.state}>
                    <th scope="row">{s.users}</th>
                    <td>{s.rps.toFixed(1)}</td>
                    <td>{s.median.toFixed(1)} s</td>
                    <td>
                      <span className="p95">
                        <b style={{ width: `${Math.round((s.p95 / MAX_P95) * 64)}px` }} aria-hidden="true" />
                        {s.p95.toFixed(1)} s
                      </span>
                    </td>
                    <td>{s.failures.toFixed(2)}</td>
                    <td>
                      <span className={`state ${s.state}`}>{STATE_LABEL[s.state]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="perf-sub">Bottlenecks found</h3>
        <ol className="bottlenecks">
          {perf.bottlenecks.map((b, i) => (
            <li key={b.title} className="bottleneck">
              <span className="bn-n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <div className="bn-top">
                  <h4 className="f">{b.title}</h4>
                  <span className={`sev ${b.severity.toLowerCase()}`}>{b.severity}</span>
                </div>
                <p className="f">{b.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="perf-more">
          {perf.more.map((m) => (
            <div key={m.title}>
              <h3 className="f">{m.title}</h3>
              <p className="f">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
