import Card from "./card";

function Watches(){
    return (
        <>
            <h1>Watches</h1>
            <div className="container">
                <Card name = "Casio" image = "https://imgs.search.brave.com/g3KoGkmuwOGefZ5BghSe-RntxWSLkLLkfWcmM88v2rg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yYW1l/c2h3YXRjaC5jb20v/Y2RuL3Nob3AvZmls/ZXMvY2FzaW8tY2hy/b25vZ3JhcGgtYmxh/Y2stZGlhbC1tZW5z/LXdhdGNoLWJtcy0z/MDBkLTJhdmRmLWEy/NTQxLTEucG5nP3Y9/MTc3OTM0ODY0NyZ3/aWR0aD05MDA" price = "price: 1000" description = "Casio golden watch"/>
                <Card name = "timex" image = "https://imgs.search.brave.com/iwyXruk4x7RPE85zEPxsiQJCP9IOlVMZWj0ZFG1F28A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/anVzdHdhdGNoZXMu/Y29tL2Nkbi9zaG9w/L2ZpbGVzL1RXRUcy/NjcwMS5wbmc_dj0x/NzkxOTU4MzM2Jndp/ZHRoPTQwMDA" price = "price: 1000" description = "Timex Leather Watch"/>
                <Card name = "rolex" image = "https://imgs.search.brave.com/8p5D66RFlfijPsFggGLL8iOIp7OQmrUJWXPiYrNZBMo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5yb2xleC5jb20v/aW1hZ2UvdXBsb2Fk/L3FfYXV0bzplY28v/Zl9hdXRvL3Rfdjct/Z3JpZC9jX2xpbWl0/LHdfMTkyMC92MS9h/Njc3YjJjNjY0ZjYv/Y2F0YWxvZ3VlLzIw/MjYvdXByaWdodC1i/YmEtd2l0aC1zaGFk/b3cvbTEyNjcxMGJs/bnItMDAwMw" price = "price: 30000" description = "Rolex Metal Watch"/>
            </div>
            
            
        </>
    )
}

export default Watches;