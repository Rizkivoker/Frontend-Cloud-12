const members = [
  {
    name: 'Muhammad Dhafa Ramadhani',
    nim: '103012580015',
    role: 'Mengerjakan Nomor 3 dan Nomor 4',
  },
  {
    name: 'Andre Fransiscus Masalle',
    nim: '103012580019',
    role: 'Mengerjakan Nomor 5',
  },
  {
    name: 'Muhammad Rizki Anshari',
    nim: 'NIM perlu dilengkapi',
    role: 'Mengerjakan Nomor 1 dan 2',
  },
  {
    name: 'Adrian Maulana',
    nim: 'NIM perlu dilengkapi',
    role: 'Mengerjakan Nomor 1 dan 2',
  },
];

export default function Team() {
  return (
    <>
      <div className="head team-heading">
        <div>
          <h1>Profil Anggota Kelompok</h1>
          <p>Kenali anggota tim di balik E-Commerce Analytics System.</p>
        </div>
      </div>

      <section className="team-grid" aria-label="Daftar anggota kelompok">
        {members.map((member, index) => (
          <article className="team-card" key={member.name}>
            <div className="team-card-top">
              <span className="team-avatar" aria-hidden="true">
                {member.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
              </span>
              <span className="team-number">ANGGOTA 0{index + 1}</span>
            </div>
            <h2>{member.name}</h2>
            <p className="team-nim">NIM: {member.nim}</p>
            <div className="team-divider" />
            <p className="team-role-label">PERAN / TUGAS</p>
            <p className="team-role">{member.role}</p>
          </article>
        ))}
      </section>
    </>
  );
}
