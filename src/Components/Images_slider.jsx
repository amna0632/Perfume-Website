import styled from "styled-components";

export const Images_slider = () => {
    return (
        <>
       <Wrapper>
        <div className="container">
             <img src="/logo.jpeg"/>
        </div>
       </Wrapper>
        </>
    )
}

const Wrapper = styled.section`

.container {
display : flex ;
justify-content : center ;


}
.container img {
height : 620px;
width : 100% ;

}

@media (max-width: 480px) {
  .container img {
    height: 220px;
  }
}


`
export default Images_slider ;