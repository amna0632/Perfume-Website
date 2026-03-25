import styled from "styled-components";

export const About = () => {
  return (
    <Wrapper>
      <div className="container">
        <h2 className="about_heading">Top Rating Perfume</h2>

        <div className="about_detail">
          <div className="heading_wrapper">
            <h2 className="about_heading_1">Top Rating Perfume</h2>
            <div className="detail_more">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum
                voluptatum fuga iste illo repudiandae saepe vel exercitationem
                laudantium, ab commodi tempore, minima eaque perspiciatis animi
                dolorem nobis odit optio officiis? Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Provident reprehenderit atque quod
                impedit iusto et quasi quia, deserunt, perferendis officiis
                debitis. Reiciendis, non! Cumque, voluptas. Voluptatem voluptas
                molestias labore maxime? Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Possimus alias quod provident, cumque vel sequi!
                Iste cupiditate a autem, veniam odio voluptatem, doloribus,
                mollitia nisi atque nihil saepe eveniet explicabo!
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil consequuntur modi 
                eligendi iure iusto est explicabo esse doloribus accusamus ratione? Sint officia ipsum ea maxime dolorum voluptates, temporibus quas sapiente.
              </p>
            </div>
          </div>
          <div className="about_perfume">
            <img src="/challenge.webp" alt="Top Perfume" />
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 80px 20px;
  background: #f8f9fa;
  width: 100%;

  .container {
    max-width: 1200px;
    margin: auto;
  }

  /* Main Heading */
  .about_heading {
    font-size: 42px;
    font-weight: 700;
    text-align: center;
    color: #222;
    margin-bottom: 60px;
    position: relative;
  }

  .about_heading::after {
    content: "";
    width: 120px;
    height: 4px;
    background: #ff6f61;
    display: block;
    margin: 15px auto 0;
    border-radius: 10px;
  }

  /* About Section */
  .about_detail {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 60px;
    flex-wrap: wrap;
  }

  /* Heading + Paragraph wrapper */
  .heading_wrapper {
    flex: 1;
    min-width: 280px;
  }

  .about_heading_1 {
    font-size: 35px;
    font-weight: bold;
    color: #ff6f61;
    margin-bottom: 20px;
    text-align: left;
  }

  .detail_more {
    display: flex;
    flex-direction: column;
  }

  .detail_more p {
    font-size: 17px;
    line-height: 1.8;
    color: #555;
    margin: 0;
  }

  /* Perfume Image */
  .about_perfume {
    flex: 1;
    min-width: 280px;
    display: flex;
    justify-content: center;
  }

  .about_perfume img {
    width: 100%;
    max-width: 500px;
    height: auto;
    border-radius: 30px;
    object-fit: cover;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
  }

  .about_perfume img:hover {
    transform: scale(1.05);
  }

  /* RESPONSIVE */
  @media (max-width: 992px) {
    .about_detail {
      flex-direction: column-reverse;
      text-align: center;
    }

    .heading_wrapper {
      text-align: center;
    }

    .about_heading_1 {
      font-size: 28px;
      margin-bottom: 15px;
    }
  }

  @media (max-width: 576px) {
    .about_heading {
      font-size: 32px;
    }

    .detail_more p {
      font-size: 14px;
    }

    .about_perfume img {
      max-width: 100%;
      height: auto;
    }
  }
`;

export default About;