/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/alt-text */
import Data from '../Data/PortfolioData'

const Random = () => {
  console.log(Data);
  return (
    <>
     <ul className="project-list">
        {
          Data.length >= 0 ? (
            Data.map((i) => {
              return(
                <>
                  <li
                    className="project-item  active"
                    data-filter-item
                    data-category="web development"
                  >
                    <a href={"#"}>
                      <figure className="project-img">
                        <div className="project-item-icon-box">
                          <ion-icon name="eye-outline"></ion-icon>
                        </div>
                        <img
                          src={i.img}
                          alt="finance"
                          loading="lazy"
                        />
                      </figure>
                      <h3 className="project-title">{i.title}</h3>
                      <p className="project-category">{i.category}</p>
                    </a>
                  </li>
                </>
              );
            })
          ) : <h1>Not found project</h1>
        }
      </ul>
    </>
  )
}

export default Random
