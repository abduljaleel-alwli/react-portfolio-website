/* eslint-disable jsx-a11y/anchor-is-valid */
import { useRef } from "react";
import "./Portfolio.css";

const Portfolio = ({ Data, Category, FilterCategory }) => {
  const Button = useRef(null);
  const ShowMenu = () => {
    Button.current.classList.toggle("active");
  };

  // function by active
  const Active = useRef(null)
  const FilterActive = () => {
    Active.current.classList.toggle('active')
  }
  // Search by category
  const OnFilter = (cat) => {
    FilterCategory(cat);
  };

  return (
    <>
      {/* #PORTFOLIO */}
      <article className="portfolio" data-page="portfolio">
        <header>
          <h2 className="h2 article-title">Portfolio</h2>
        </header>
        <section className="projects">
          <ul className="filter-list">
            {Category.length ? (
              Category.map((i) => {
                return (
                  <li ref={Active} className="filter-item">
                    <button onClick={() => (OnFilter(i) & FilterActive())} data-filter-btn>{i}</button>
                  </li>
                );
              })
            ) : (
              <li>Not found category</li>
            )}
          </ul>
          <div className="filter-select-box">
            <button
              onClick={ShowMenu}
              ref={Button}
              className="filter-select"
              data-select
            >
              <div className="select-value" data-selecct-value>
                Select category
              </div>
              <div className="select-icon">
                <ion-icon name="chevron-down"></ion-icon>
              </div>
            </button>
            <ul className="select-list">
              {Category.length ? (
                Category.map((i) => {
                  return (
                    <li className="select-item">
                      <button onClick={() => OnFilter(i)}>{i}</button>
                    </li>
                  );
                })
              ) : (
                <li>Not found category</li>
              )}
            </ul>
          </div>
          <ul className="project-list">
            {Data.length >= 0 ? (
              Data.map((i) => {
                return (
                  <>
                    <li
                      className="project-item  active"
                      data-filter-item
                      data-category="web development"
                      key={i.id}
                    >
                      <a href={"#"}>
                        <figure className="project-img">
                          <div className="project-item-icon-box">
                            <ion-icon name="eye-outline"></ion-icon>
                          </div>
                          <img src={i.img} alt="finance" loading="lazy" />
                        </figure>
                        <h3 className="project-title">{i.title}</h3>
                        <p className="project-category">{i.type}</p>
                      </a>
                    </li>
                  </>
                );
              })
            ) : (
              <h1>Not found project</h1>
            )}
          </ul>
        </section>
      </article>
    </>
  );
};

export default Portfolio;
