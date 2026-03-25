import styled from "styled-components"
import { GrDeliver } from "react-icons/gr";
import { MdOutlineFindReplace } from "react-icons/md";
import { VscWorkspaceTrusted } from "react-icons/vsc";

export const  Imformation = () => {
    
  return (
    <Info>
      <div className="design">

        <div className="setting">
          <GrDeliver className="icon" />
          <p>Free Delivery</p>
        </div>

        <div className="setting">
         <MdOutlineFindReplace className="icon" />
          <p>30 Days Replacement</p>
        </div>

        <div className="setting">
          <VscWorkspaceTrusted className="icon" />
          <p>Modelin Delivered </p>
        </div>

         <div className="setting">
          <GrDeliver className="icon" />
          <p>2 years Warranty</p>
        </div>


      </div>
    </Info>
  );
};


const Info = styled.section`
.design {
  position : relative ;
  right : 90px ;
  display:flex;
  justify-content: center;   /* horizontally center */
  gap: 40px;
  padding: 30px 0;
}

.setting {

  display: flex;
  flex-direction: column;   /* icon upar, text neeche */
  align-items: center;      /* icon + text center */
  gap: 6px;
}

.icon {

  font-size: 32px;
  color: #111;
}

.setting p {
  position : relative ;
  left : 0px ;
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

  @media (max-width: 992px) {
  .design  {
  position : relative ;
   left : -10px ;
}
   .icon {
   position : relative ;
   left : 10px;
  font-size: 22px;
  color: #111;
}

.setting p {
  position : relative ;
  left : 13px ;
  font-size: 10px;
  font-weight: 500;
  color: #333;
}

  }  
    

`;

export default Imformation;