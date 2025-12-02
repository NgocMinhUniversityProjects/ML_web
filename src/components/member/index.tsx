const GROUP_MEMBERS = [
  { first: 'Bùi', last: 'Ngọc Minh', id: '2312046', email : "minh.buingocbkhoa@hcmut.edu.vn" },
  { first: 'Lê', last: 'Trọng Thiện', id : "2313233", email: 'thien.lee@hcmut.edu.vn' },
];

export default function Member(){
    return (
        <section className="section" aria-labelledby="members">
          <h2 id="members" className="section-title">Thành viên nhóm</h2>
          <table className="members-table" role="table">
            <thead>
              <tr>
                <th>Họ và tên</th>
                <th>MSSV</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {GROUP_MEMBERS.map((m) => (
                <tr key={m.id}>
                  <td>{m.first + " " + m.last}</td>
                  <td>{m.id}</td>
                  <td>{m.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
    )
}