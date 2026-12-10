import ExperienceTabs from './ExperienceTabs'

export default function Experience() {
  return (
    <section className="qualification section" id="experience">
      <h2 className="section__title">Experience</h2>
      <ExperienceTabs>
        <div className="experience__entries">
          <article className="experience__card">
            <header className="experience__header">
              <div>
                <h3>Software Engineer</h3>
                <p>Crest Data Systems</p>
              </div>
              <p className="experience__dates">Nov 2023 – Present</p>
            </header>
            <div className="experience__details">
              <div>
                <h4>Splunk Cloud Add-ons</h4>
                <p>Delivered 50+ fixes and features for production add-ons across AWS, Microsoft Cloud Services, Google Cloud, and Microsoft 365. Resolved CloudWatch Logs throttling and high-volume ingestion issues.</p>
                <p>Built an SPL dashboard to track throughput, source latency, and ingestion lag, cutting average debugging time from roughly two hours to under 45 minutes.</p>
                <p>Automated cloud performance QA with Python, from dataset generation and ingestion validation through cleanup and reporting. Reduced manual effort by 95% and shortened each run from roughly 20 minutes to under 30 seconds.</p>
              </div>
              <div>
                <h4>Splunk Connect for SNMP</h4>
                <p>Shipped IPv4 and IPv6 device autodiscovery. Tests with 500+ simulated devices achieved roughly 98% correct identification. The feature reduced manual network onboarding effort by roughly 70%.</p>
              </div>
              <div>
                <h4>ServiceNow Integrations</h4>
                <p>Led the Lansweeper integration upgrade to the Zurich release and rebuilt guided setup in UI Builder, cutting the component count by roughly half.</p>
                <p>Built Censys Related Infrastructure support and extended the Apiiro CMDB integration to upsert 10+ new metadata fields, with schema validation for partial updates.</p>
              </div>
            </div>
          </article>

          <article className="experience__card">
            <header className="experience__header">
              <div>
                <h3>Software Engineer Intern</h3>
                <p>Reliance Industries Ltd.</p>
              </div>
              <p className="experience__dates">May 2023 – Jun 2023</p>
            </header>
            <div className="experience__details">
              <div>
                <p>Optimized SQL queries and front-end assets across four production sites. Rebuilt a legacy ingestion script as a Node.js pipeline that standardized data from 100+ heterogeneous JSON files before loading it into MongoDB.</p>
              </div>
            </div>
          </article>
        </div>

        <div className="experience__entries">
          <article className="experience__card">
            <header className="experience__header">
              <div>
                <h3>B.Tech. in Computer Engineering</h3>
                <p>Pandit Deendayal Energy University</p>
              </div>
              <p className="experience__dates">2020 – 2024</p>
            </header>
            <div className="experience__details">
              <p>CPI 9.52</p>
            </div>
          </article>
        </div>
      </ExperienceTabs>
    </section>
  )
}
