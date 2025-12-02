import "./index.css"

export function Code(p : {content : string, className? : string, id? : string}){
    return <pre 
        id = {p.id}
        className={(p.className ?? "") + " code" }>{
        p.content.replaceAll("\r", "\r\n")
    }</pre>
}

export function CodeBright(p : {content : string, className? : string, id? : string}){
    return (
        <div className="cover">
        {p.content.split("\r").map(
            str => <p className="codeBright">{str.split("#")[0]}</p>
        )}
        </div>
    )
}