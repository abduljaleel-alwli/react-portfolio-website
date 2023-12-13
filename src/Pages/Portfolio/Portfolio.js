/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect } from "react";
import "./Portfolio.css";

const Portfolio = ({ Data, Category, FilterCategory }) => {
  
   // Search by category
  const OnFilter = (cat) => {
    FilterCategory(cat);
  };

  useEffect(() => {
    const select = document.querySelector("[data-select]");
    const selectItems = document.querySelectorAll("[data-select-item]");
    const selectValue = document.querySelector("[data-selecct-value]");
    const filterItems = document.querySelectorAll("[data-filter-item]");

    const dataFilterBtn = document.querySelector('[data-filter-btn]');
    const dataFilterItem = document.querySelector('[data-filter-item]')

    const elementToggleFunc = elem => elem.classList.toggle("active");
    select.addEventListener("click", () => elementToggleFunc(select));
    dataFilterBtn.addEventListener("click", () => elementToggleFunc(dataFilterItem));

    const filterFunc = function (selectedValue) {
      for (let i = 0; i < filterItems.length; i++) {
        if (selectedValue === "all") {
          filterItems[i].classList.add("active");
          } else if (selectedValue === filterItems[i].dataset.category) {
            filterItems[i].classList.add("active");
          } else {
            filterItems[i].classList.remove("active");
          }
        }
    }

    // add event in all select items
    for (let i = 0; i < selectItems.length; i++) {
      selectItems[i].addEventListener("click", function () {
        let selectedValue = this.innerText.toLowerCase();
        selectValue.innerText = this.innerText;
        elementToggleFunc(select);
        filterFunc(selectedValue);
      });
    }
    

  }, [])
  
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
                  <li className="filter-item" data-filter-item>
                    <button onClick={() => (OnFilter(i))} data-filter-btn>{i}</button>
                  </li>
                );
              })
            ) : (
              <li>Not found category</li>
            )}
          </ul>
          <div className="filter-select-box">
            <button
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
                      <button onClick={() => OnFilter(i)} data-select-item>{i}</button>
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
