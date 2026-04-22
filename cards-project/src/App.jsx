import Cards from "./components/Cards"
import companies from "./data/vacancey"

function App() {

  return (
    <>

      <div className="container">
        <div className="row">

          {
            companies.map((v,i) => (
              <div key={i}>
                <Cards company={v.company} logo={v.logo} posted={v.posted} role={v.role} type={v.type} level={v.level} salary={v.salary} location={v.location} />
              </div>
            ))
          }


        </div>
      </div>

    </>
  )
}

export default App