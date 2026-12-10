export default function TechnicalSkills() {
  return (
    <section className="skills section" id="skills">
      <h2 className="section__title">Technical Skills</h2>
      <div className="container expertise__grid">
        <article className="experience__card">
          <h3>Data Engineering &amp; Automation</h3>
          <p>Python, SQL, Node.js, MongoDB, ingestion pipelines, schema validation, performance testing</p>
        </article>
        <article className="experience__card">
          <h3>Observability &amp; Cloud</h3>
          <p>Splunk, SPL, UCC framework, AWS, Azure, Google Cloud, Microsoft 365</p>
        </article>
        <article className="experience__card">
          <h3>Enterprise Integrations</h3>
          <p>ServiceNow CMDB, REST APIs, SNMP, Docker, MicroK8s</p>
        </article>
      </div>
    </section>
  )
}
