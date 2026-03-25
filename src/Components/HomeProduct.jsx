import styled from "styled-components";
import { Product_Detail } from "../Data/Product_list";
import { Link } from "react-router-dom";

export const HomeProduct  = () => {
    return ( 
    <Wrapper>
            <div className="container">
                <div className="header-area">
                    <h1>New Arrivals</h1>
                </div>

                <div className="grid">
                    {Product_Detail.map((curElem) => (
                        <div className="section"  key={curElem.id}>

                              <span className="badge">New</span>
                           <Link to={`/product/${curElem.id}`}>
                           <img src={curElem.image} alt={curElem.title}/>
                           </Link>

                           <h3> <span  className="color_change">Brand : </span> {curElem.title}</h3>
                           <h4><span  className="color_change">Sex : </span>{curElem.SKU}</h4>
                           <p> <span  className="color_change">Price  : </span>{curElem.price}</p>
                        </div>
                    )) }
                </div>
            </div>
        </Wrapper>

        
    )
}

const Wrapper = styled.section`
  padding: 60px 5%;
  background: #f8f9fa;

  .container {
    max-width: 1300px;
    margin: auto;
  }

  .header-area {
    text-align: center;
    margin-bottom: 40px;
  }

  .header-area h1 {
    font-size: 36px;
    font-weight: 700;
    color: #222;
  }

  .header-area h1::after {
    content: "";
    width: 120px;
    height: 4px;
    background: #ff6f61;
    display: block;
    margin: 10px auto 0;
    border-radius: 10px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  .section {
    position: relative;
    background: #fff;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 5px 20px rgba(0,0,0,0.08);
    transition: 0.3s ease;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-bottom: 15px;
  }

  .section:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  }

  .section img {
    width: 100%;
    height: auto;
    object-fit: contain;
    padding: 10px;
    transition: 0.3s;
  }

  .section:hover img {
    transform: scale(1.05);
  }

  .section h3, .section h4, .section p {
    margin-left: 10px;
    margin-bottom: 8px;
  }

  .section h3 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }

  .section h4 {
    font-size: 14px;
    font-weight: 500;
    color: #555;
  }

  .section p {
    font-size: 16px;
    font-weight: bold;
    color: #000;
  }

  .color_change {
    color: #ff6f61;
    font-weight: bold;
  }

  .badge {
    position: absolute;
    background: #ff3b3b;
    color: white;
    padding: 5px 23px;
    border-radius: 20px;
    top: 20px;
    left: 20px;
    font-size: 12px;
    z-index: 2;
  }

  /* RESPONSIVE */
  @media (max-width: 1200px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .grid {
      grid-template-columns: 1fr;
      gap: 15px;
    }

    .header-area h1 {
      font-size: 28px;
    }
  }

  @media (max-width: 480px) {
    padding: 40px 3%;
    
    .section {
      padding-bottom: 10px;
    }

    .section h3, .section h4, .section p {
      font-size: 14px;
      margin-left: 8px;
    }

    .badge {
  
      padding: 7px 30px;
      font-size: 10px;
    }
  }
`;


export default HomeProduct ;