export function Header(p: {title : string, subs : string[]}){
    return (
        <section className="section center title card" aria-labelledby="title">
        <h1 id="title" className="section-title">{p.title}</h1>
          {p.subs.map(s => <p className="subtitle">{s}</p>)}
          <section className='center flex-row'>
            <div className='distance card no-shadow'>
              <p>Nhóm</p>
              <p>MLP2</p>
            </div>
            <div className='distance card no-shadow'>
              <p>Năm học</p>
              <p>2024 - 2025</p>
            </div>
            <div className='distance card no-shadow'>
              <p>Học kì</p>
              <p>251</p>
            </div>
          </section>
        </section>
    )
}