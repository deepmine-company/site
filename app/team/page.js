export default function Team() {
  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Executive Officer & Founder",
      bio: "Former VP of AI Research at a leading tech company. PhD in Deep Learning from MIT. 15 years experience applying neural networks to problems that don't require neural networks."
    },
    {
      name: "Marcus Thorvaldsson",
      role: "Chief Mining Officer",
      bio: "Third-generation Greenlandic mining engineer with expertise in Arctic mineral extraction. Pioneered the concept of 'AI-first drilling' after reading a blog post about machine learning."
    },
    {
      name: "Dr. Rajesh Patel",
      role: "Chief AI Officer",
      bio: "Previously led autonomous vehicle research. Holds 47 patents in artificial intelligence. Convinced that if AI can drive cars, it can definitely operate mining equipment at 15km depth."
    },
    {
      name: "Elena Volkov",
      role: "VP of Geological AI",
      bio: "Geophysicist turned machine learning engineer. Published over 60 papers on using transformer models for seismic analysis. Still not entirely sure why transformers work."
    },
    {
      name: "James O'Brien",
      role: "Chief Technology Officer",
      bio: "Serial entrepreneur with 3 successful AI startups. Expertise in scaling deep learning infrastructure. Learned about mining geology from a 6-hour YouTube documentary."
    },
    {
      name: "Dr. Yuki Tanaka",
      role: "Head of AI Safety",
      bio: "Ensuring our AI systems dig in the right direction. PhD in AI Alignment. Primary responsibility is making sure the machines stop when we tell them to."
    }
  ]

  return (
    <main>
      <section className="section team-header">
        <div className="container">
          <h1>Our Team</h1>
          <p className="team-intro">
            DeepMine is led by a world-class team of AI researchers, mining engineers, and
            visionaries who share a common belief: that artificial intelligence can solve
            any problem, including ones that are primarily mechanical in nature.
          </p>
        </div>
      </section>

      <section className="section team-grid-section">
        <div className="container">
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-photo-placeholder">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section team-join">
        <div className="container">
          <h2>Join Our Mission</h2>
          <p>
            We're always looking for talented individuals who believe that the solution to
            physical engineering challenges is more neural networks. If you have experience
            in AI, machine learning, or are willing to learn on the job while operating
            multi-million dollar mining equipment, we want to hear from you.
          </p>
        </div>
      </section>
    </main>
  )
}
