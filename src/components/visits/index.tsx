import { useNavigate } from "react-router-dom"

function link(Nav : (s : string) => void, url : string){
    return (
        <section className="mouse-hand" onClick={() => Nav(url)}>
            <img className="icon" alt="" src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/2048px-HTML5_logo_and_wordmark.svg.png"></img>
            <p>View page {url}</p>
        </section>
    )
}

export default function Visits(p : {github : string, collab : string, page? : string | string[]}){
    const _Nav = useNavigate()

    const Nav = (url: string) => {
        // Check if it's an external URL
        if (url.startsWith('http://') || url.startsWith('https://')) {
            window.open(url, '_blank');
        } else {
            _Nav(url);
        }
    };

    return (
        <section>
          {/* <p className='center fbig'>View source code / collab notebook của nhóm tại:</p> */}
          <section className='center flex-row'>
            {
                p.page ? (
                    typeof p.page === "string" ? link(Nav, p.page) : p.page.map(s => link(Nav, s))
                ) : ""
            }

              <section className="mouse-hand" onClick={() => Nav(p.github)}>
                <img className="icon" alt="" src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Octicons-mark-github.svg/2048px-Octicons-mark-github.svg.png"></img>
                <p>View on Github</p>
              </section>  

              <section className="mouse-hand" onClick={() => Nav(p.collab)}>
                <img className='icon' alt="" src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Google_Colaboratory_SVG_Logo.svg/977px-Google_Colaboratory_SVG_Logo.svg.png"></img>
                <p>View on Google Collab</p>
              </section>
          </section>
        </section>
    )
}